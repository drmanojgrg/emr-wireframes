import { WorkflowInstance, WorkflowNode, WorkflowEdge, AgentPool, QueuedTask } from '@/types/workflow';

export interface ExecutionContext {
  workflowId: string;
  instanceId: string;
  currentNodeId: string;
  variables: Record<string, any>;
  history: ExecutionStep[];
  startTime: Date;
  metadata: Record<string, any>;
}

export interface ExecutionStep {
  nodeId: string;
  timestamp: Date;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  input?: any;
  output?: any;
  error?: string;
  assignedAgent?: string;
  duration?: number;
}

export interface ExecutionResult {
  success: boolean;
  finalOutput?: any;
  error?: string;
  executionTime: number;
  stepsCompleted: number;
  totalSteps: number;
}

export class WorkflowExecutionEngine {
  private pools: Map<string, AgentPool> = new Map();
  private runningInstances: Map<string, ExecutionContext> = new Map();
  private eventListeners: Map<string, ((event: ExecutionEvent) => void)[]> = new Map();

  constructor() {
    this.initializeDefaultPools();
  }

  private initializeDefaultPools() {
    // Initialize with sample pools
    const defaultPools: AgentPool[] = [
      {
        id: 'priority-pool',
        name: 'Priority Review Pool',
        type: 'priority',
        description: 'High priority cases',
        agents: [],
        routingStrategy: 'priority',
        maxQueueSize: 50,
        averageHandlingTime: 30,
        slaTarget: 60,
        escalationThreshold: 120,
        workingHours: {
          start: '06:00',
          end: '22:00',
          timezone: 'EST',
          daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
        },
        settings: {
          autoAssignment: true,
          allowReassignment: true,
          requireSkillMatch: true,
          enableOverflow: true,
        },
      },
      {
        id: 'routine-pool',
        name: 'Routine Review Pool',
        type: 'routine',
        description: 'Standard workflow processing',
        agents: [],
        routingStrategy: 'load_balanced',
        maxQueueSize: 100,
        averageHandlingTime: 25,
        slaTarget: 240,
        escalationThreshold: 480,
        workingHours: {
          start: '08:00',
          end: '17:00',
          timezone: 'EST',
          daysOfWeek: [1, 2, 3, 4, 5],
        },
        settings: {
          autoAssignment: true,
          allowReassignment: false,
          requireSkillMatch: false,
          enableOverflow: true,
          overflowPoolId: 'escalation-pool',
        },
      },
    ];

    defaultPools.forEach(pool => {
      this.pools.set(pool.id, pool);
    });
  }

  async executeWorkflow(
    workflow: WorkflowInstance,
    initialData: any = {},
    options: {
      priority?: number;
      assignedAgent?: string;
      metadata?: Record<string, any>;
    } = {}
  ): Promise<ExecutionResult> {
    const instanceId = `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const startTime = new Date();

    // Find start node
    const startNode = workflow.nodes.find(node => node.type === 'start');
    if (!startNode) {
      throw new Error('Workflow must have a start node');
    }

    // Create execution context
    const context: ExecutionContext = {
      workflowId: workflow.id,
      instanceId,
      currentNodeId: startNode.id,
      variables: { ...initialData },
      history: [],
      startTime,
      metadata: options.metadata || {},
    };

    this.runningInstances.set(instanceId, context);

    try {
      // Execute workflow
      const result = await this.executeFromNode(workflow, context, startNode.id);
      
      this.emitEvent({
        type: 'workflow_completed',
        instanceId,
        workflowId: workflow.id,
        result,
        timestamp: new Date(),
      });

      return result;
    } catch (error) {
      const result: ExecutionResult = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        executionTime: Date.now() - startTime.getTime(),
        stepsCompleted: context.history.filter(step => step.status === 'completed').length,
        totalSteps: workflow.nodes.length,
      };

      this.emitEvent({
        type: 'workflow_failed',
        instanceId,
        workflowId: workflow.id,
        error: result.error,
        timestamp: new Date(),
      });

      return result;
    } finally {
      this.runningInstances.delete(instanceId);
    }
  }

  private async executeFromNode(
    workflow: WorkflowInstance,
    context: ExecutionContext,
    nodeId: string
  ): Promise<ExecutionResult> {
    const node = workflow.nodes.find(n => n.id === nodeId);
    if (!node) {
      throw new Error(`Node ${nodeId} not found in workflow`);
    }

    context.currentNodeId = nodeId;

    // Execute the current node
    const stepResult = await this.executeNode(workflow, context, node);
    
    // Add to history
    context.history.push(stepResult);

    // Check if this is an end node or if execution failed
    if (node.type === 'end' || stepResult.status === 'failed') {
      return {
        success: stepResult.status === 'completed',
        finalOutput: stepResult.output,
        error: stepResult.error,
        executionTime: Date.now() - context.startTime.getTime(),
        stepsCompleted: context.history.filter(step => step.status === 'completed').length,
        totalSteps: workflow.nodes.length,
      };
    }

    // Find next node(s) to execute
    const nextNodeIds = this.getNextNodes(workflow, node, stepResult.output);
    
    if (nextNodeIds.length === 0) {
      throw new Error(`No next node found after ${nodeId}`);
    }

    // For simplicity, execute the first next node (in a real implementation, 
    // you might want to handle parallel execution)
    return this.executeFromNode(workflow, context, nextNodeIds[0]);
  }

  private async executeNode(
    workflow: WorkflowInstance,
    context: ExecutionContext,
    node: WorkflowNode
  ): Promise<ExecutionStep> {
    const step: ExecutionStep = {
      nodeId: node.id,
      timestamp: new Date(),
      status: 'running',
      input: context.variables,
    };

    this.emitEvent({
      type: 'node_started',
      instanceId: context.instanceId,
      nodeId: node.id,
      timestamp: step.timestamp,
    });

    try {
      let output: any;
      let assignedAgent: string | undefined;

      switch (node.type) {
        case 'start':
          output = context.variables;
          step.status = 'completed';
          break;

        case 'task':
          if (node.data.requiresAgent) {
            // Route to appropriate pool
            const poolId = node.data.poolId || this.selectPoolForTask(node);
            const pool = this.pools.get(poolId);
            
            if (!pool) {
              throw new Error(`Pool ${poolId} not found`);
            }

            assignedAgent = await this.assignTaskToAgent(pool, {
              id: `task_${Date.now()}`,
              workflowInstanceId: context.instanceId,
              nodeId: node.id,
              type: node.data.taskType || 'review',
              priority: node.data.priority || 5,
              data: context.variables,
              createdAt: new Date(),
              assignedPoolId: poolId,
              status: 'pending',
              slaDeadline: new Date(Date.now() + (pool.slaTarget * 60 * 1000)),
              requiredSkills: node.data.requiredSkills || [],
            });

            // In a real implementation, this would wait for agent completion
            output = await this.simulateAgentWork(node, context.variables);
          } else {
            // Automated task
            output = await this.executeAutomatedTask(node, context.variables);
          }
          step.status = 'completed';
          break;

        case 'decision':
          output = this.evaluateDecision(node, context.variables);
          step.status = 'completed';
          break;

        case 'agent':
          const agentPoolId = node.data.poolId || 'routine-pool';
          const agentPool = this.pools.get(agentPoolId);
          
          if (!agentPool) {
            throw new Error(`Agent pool ${agentPoolId} not found`);
          }

          assignedAgent = await this.assignTaskToAgent(agentPool, {
            id: `agent_task_${Date.now()}`,
            workflowInstanceId: context.instanceId,
            nodeId: node.id,
            type: 'agent_review',
            priority: node.data.priority || 5,
            data: context.variables,
            createdAt: new Date(),
            assignedPoolId: agentPoolId,
            status: 'pending',
            slaDeadline: new Date(Date.now() + (agentPool.slaTarget * 60 * 1000)),
            requiredSkills: node.data.requiredSkills || [],
          });

          output = await this.simulateAgentWork(node, context.variables);
          step.status = 'completed';
          break;

        case 'pool':
          // Route entire workflow to a pool for processing
          const targetPoolId = node.data.poolId || 'routine-pool';
          const targetPool = this.pools.get(targetPoolId);
          
          if (!targetPool) {
            throw new Error(`Target pool ${targetPoolId} not found`);
          }

          output = {
            routedToPool: targetPoolId,
            queuePosition: await this.getQueuePosition(targetPool),
            estimatedProcessingTime: targetPool.averageHandlingTime,
          };
          step.status = 'completed';
          break;

        case 'end':
          output = context.variables;
          step.status = 'completed';
          break;

        default:
          throw new Error(`Unknown node type: ${node.type}`);
      }

      step.output = output;
      step.assignedAgent = assignedAgent;
      step.duration = Date.now() - step.timestamp.getTime();

      // Update context variables with output
      if (output && typeof output === 'object') {
        Object.assign(context.variables, output);
      }

      this.emitEvent({
        type: 'node_completed',
        instanceId: context.instanceId,
        nodeId: node.id,
        output,
        timestamp: new Date(),
      });

      return step;
    } catch (error) {
      step.status = 'failed';
      step.error = error instanceof Error ? error.message : 'Unknown error';
      step.duration = Date.now() - step.timestamp.getTime();

      this.emitEvent({
        type: 'node_failed',
        instanceId: context.instanceId,
        nodeId: node.id,
        error: step.error,
        timestamp: new Date(),
      });

      return step;
    }
  }

  private getNextNodes(workflow: WorkflowInstance, currentNode: WorkflowNode, output: any): string[] {
    const outgoingEdges = workflow.edges.filter(edge => edge.source === currentNode.id);
    
    if (currentNode.type === 'decision') {
      // For decision nodes, find the edge that matches the condition
      const matchingEdge = outgoingEdges.find(edge => {
        if (edge.data?.condition) {
          return this.evaluateCondition(edge.data.condition, output);
        }
        return edge.data?.isDefault;
      });
      
      return matchingEdge ? [matchingEdge.target] : [];
    }
    
    // For other nodes, return all target nodes
    return outgoingEdges.map(edge => edge.target);
  }

  private evaluateCondition(condition: string, data: any): boolean {
    try {
      // Simple condition evaluation (in production, use a proper expression evaluator)
      const func = new Function('data', `return ${condition}`);
      return func(data);
    } catch {
      return false;
    }
  }

  private evaluateDecision(node: WorkflowNode, variables: any): any {
    const logic = node.data.decisionLogic;
    
    if (typeof logic === 'string') {
      try {
        const func = new Function('data', `return ${logic}`);
        return func(variables);
      } catch {
        return false;
      }
    }
    
    return logic;
  }

  private async executeAutomatedTask(node: WorkflowNode, variables: any): Promise<any> {
    // Simulate automated task execution
    const taskType = node.data.taskType;
    
    switch (taskType) {
      case 'data_validation':
        return this.validateData(variables);
      case 'notification':
        return this.sendNotification(node.data, variables);
      case 'calculation':
        return this.performCalculation(node.data, variables);
      default:
        return { ...variables, automated: true, timestamp: new Date() };
    }
  }

  private validateData(data: any): any {
    // Simple data validation
    const required = ['patientId', 'caseType'];
    const missing = required.filter(field => !data[field]);
    
    return {
      ...data,
      validation: {
        isValid: missing.length === 0,
        missingFields: missing,
        validatedAt: new Date(),
      },
    };
  }

  private sendNotification(config: any, data: any): any {
    // Simulate notification sending
    return {
      ...data,
      notification: {
        sent: true,
        type: config.notificationType,
        recipient: config.recipient,
        sentAt: new Date(),
      },
    };
  }

  private performCalculation(config: any, data: any): any {
    // Simulate calculation
    return {
      ...data,
      calculation: {
        result: Math.random() * 100,
        formula: config.formula,
        calculatedAt: new Date(),
      },
    };
  }

  private selectPoolForTask(node: WorkflowNode): string {
    // Simple pool selection logic based on task properties
    const priority = node.data.priority || 5;
    const complexity = node.data.complexity || 'routine';
    
    if (priority >= 8 || complexity === 'complex') {
      return 'priority-pool';
    }
    
    return 'routine-pool';
  }

  private async assignTaskToAgent(pool: AgentPool, task: QueuedTask): Promise<string> {
    // Simulate agent assignment based on pool routing strategy
    const availableAgents = pool.agents.filter(agent => 
      agent.availability === 'available' && 
      agent.currentLoad < agent.capacity
    );

    if (availableAgents.length === 0) {
      throw new Error(`No available agents in pool ${pool.id}`);
    }

    let selectedAgent;
    
    switch (pool.routingStrategy) {
      case 'priority':
        selectedAgent = availableAgents.sort((a, b) => b.priority - a.priority)[0];
        break;
      case 'load_balanced':
        selectedAgent = availableAgents.sort((a, b) => a.currentLoad - b.currentLoad)[0];
        break;
      case 'skill_based':
        selectedAgent = availableAgents.find(agent => 
          task.requiredSkills.every(skill => agent.skills.includes(skill))
        ) || availableAgents[0];
        break;
      case 'round_robin':
      default:
        selectedAgent = availableAgents[0]; // Simplified round-robin
        break;
    }

    return selectedAgent.userId;
  }

  private async simulateAgentWork(node: WorkflowNode, variables: any): Promise<any> {
    // Simulate agent processing time
    const processingTime = (node.data.estimatedDuration || 30) * 1000; // Convert to ms
    await new Promise(resolve => setTimeout(resolve, Math.min(processingTime, 1000))); // Cap simulation at 1s

    return {
      ...variables,
      agentReview: {
        completed: true,
        agent: 'simulated-agent',
        decision: 'approved', // Simplified decision
        notes: 'Automated simulation of agent review',
        completedAt: new Date(),
      },
    };
  }

  private async getQueuePosition(pool: AgentPool): Promise<number> {
    // Simulate queue position calculation
    return Math.floor(Math.random() * 10) + 1;
  }

  // Event system for workflow monitoring
  addEventListener(event: string, callback: (event: ExecutionEvent) => void) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event)!.push(callback);
  }

  removeEventListener(event: string, callback: (event: ExecutionEvent) => void) {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  private emitEvent(event: ExecutionEvent) {
    const listeners = this.eventListeners.get(event.type);
    if (listeners) {
      listeners.forEach(callback => callback(event));
    }
  }

  // Pool management methods
  addPool(pool: AgentPool) {
    this.pools.set(pool.id, pool);
  }

  removePool(poolId: string) {
    this.pools.delete(poolId);
  }

  updatePool(poolId: string, updates: Partial<AgentPool>) {
    const pool = this.pools.get(poolId);
    if (pool) {
      this.pools.set(poolId, { ...pool, ...updates });
    }
  }

  getPool(poolId: string): AgentPool | undefined {
    return this.pools.get(poolId);
  }

  getAllPools(): AgentPool[] {
    return Array.from(this.pools.values());
  }

  // Instance management
  getRunningInstances(): ExecutionContext[] {
    return Array.from(this.runningInstances.values());
  }

  getInstanceById(instanceId: string): ExecutionContext | undefined {
    return this.runningInstances.get(instanceId);
  }

  terminateInstance(instanceId: string): boolean {
    return this.runningInstances.delete(instanceId);
  }
}

export interface ExecutionEvent {
  type: 'workflow_started' | 'workflow_completed' | 'workflow_failed' | 
        'node_started' | 'node_completed' | 'node_failed' |
        'agent_assigned' | 'task_queued';
  instanceId: string;
  workflowId?: string;
  nodeId?: string;
  timestamp: Date;
  data?: any;
  output?: any;
  error?: string;
  result?: ExecutionResult;
}

// Singleton instance
export const workflowEngine = new WorkflowExecutionEngine();
