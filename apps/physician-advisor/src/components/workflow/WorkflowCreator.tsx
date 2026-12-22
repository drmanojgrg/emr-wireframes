'use client';

import React, { useState, useCallback, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';

import {
  Play,
  Square,
  Diamond,
  Users,
  Bot,
  Settings,
  Save,
  Download,
  Upload,
  Trash2,
  Plus,
  Eye,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Workflow as WorkflowIcon
} from 'lucide-react';

import { Workflow, WorkflowNode, WorkflowEdge, AgentPool } from '@/types/workflow';
import { useMemoryTracking } from '@/hooks/useMemoryTracking';

// Custom Node Components
const StartNode = ({ data }: { data: any }) => (
  <div className="px-4 py-2 shadow-md rounded-md bg-green-100 border-2 border-green-500">
    <div className="flex items-center">
      <Play className="w-4 h-4 mr-2 text-green-600" />
      <div className="ml-2">
        <div className="text-lg font-bold text-green-800">{data.label}</div>
        {data.description && <div className="text-sm text-green-600">{data.description}</div>}
      </div>
    </div>
  </div>
);

const TaskNode = ({ data }: { data: any }) => (
  <div className="px-4 py-2 shadow-md rounded-md bg-blue-100 border-2 border-blue-500">
    <div className="flex items-center">
      <Square className="w-4 h-4 mr-2 text-blue-600" />
      <div className="ml-2">
        <div className="text-lg font-bold text-blue-800">{data.label}</div>
        {data.description && <div className="text-sm text-blue-600">{data.description}</div>}
        {data.taskType && (
          <div className="text-xs bg-blue-200 px-2 py-1 rounded mt-1">{data.taskType}</div>
        )}
      </div>
    </div>
  </div>
);

const DecisionNode = ({ data }: { data: any }) => (
  <div className="px-4 py-2 shadow-md rounded-md bg-yellow-100 border-2 border-yellow-500 transform rotate-45">
    <div className="flex items-center transform -rotate-45">
      <Diamond className="w-4 h-4 mr-2 text-yellow-600" />
      <div className="ml-2">
        <div className="text-sm font-bold text-yellow-800">{data.label}</div>
      </div>
    </div>
  </div>
);

const AgentNode = ({ data }: { data: any }) => (
  <div className="px-4 py-2 shadow-md rounded-md bg-purple-100 border-2 border-purple-500">
    <div className="flex items-center">
      {data.agentType === 'ai' ? (
        <Bot className="w-4 h-4 mr-2 text-purple-600" />
      ) : (
        <Users className="w-4 h-4 mr-2 text-purple-600" />
      )}
      <div className="ml-2">
        <div className="text-lg font-bold text-purple-800">{data.label}</div>
        {data.description && <div className="text-sm text-purple-600">{data.description}</div>}
        {data.agentType && (
          <div className="text-xs bg-purple-200 px-2 py-1 rounded mt-1">
            {data.agentType.toUpperCase()}
          </div>
        )}
      </div>
    </div>
  </div>
);

const PoolNode = ({ data }: { data: any }) => (
  <div className="px-4 py-2 shadow-md rounded-md bg-orange-100 border-2 border-orange-500">
    <div className="flex items-center">
      <Users className="w-4 h-4 mr-2 text-orange-600" />
      <div className="ml-2">
        <div className="text-lg font-bold text-orange-800">{data.label}</div>
        {data.description && <div className="text-sm text-orange-600">{data.description}</div>}
        {data.poolType && (
          <div className="text-xs bg-orange-200 px-2 py-1 rounded mt-1">
            {data.poolType.toUpperCase()} POOL
          </div>
        )}
      </div>
    </div>
  </div>
);

const EndNode = ({ data }: { data: any }) => (
  <div className="px-4 py-2 shadow-md rounded-md bg-red-100 border-2 border-red-500">
    <div className="flex items-center">
      <Square className="w-4 h-4 mr-2 text-red-600" />
      <div className="ml-2">
        <div className="text-lg font-bold text-red-800">{data.label}</div>
        {data.description && <div className="text-sm text-red-600">{data.description}</div>}
      </div>
    </div>
  </div>
);

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  decision: DecisionNode,
  agent: AgentNode,
  pool: PoolNode,
  end: EndNode,
};

export default function WorkflowCreator() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeType, setSelectedNodeType] = useState<string>('task');
  const [showNodePanel, setShowNodePanel] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [workflowName, setWorkflowName] = useState('New Workflow');
  const [workflowDescription, setWorkflowDescription] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);

  // Memory tracking
  const { trackEdit } = useMemoryTracking({
    userId: 'workflow-designer',
    userRole: 'Admin'
  });

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onAddNode = useCallback(
    (type: string) => {
      const newNode: Node = {
        id: `${type}_${Date.now()}`,
        type,
        position: { x: Math.random() * 500, y: Math.random() * 300 },
        data: {
          label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
          description: '',
          ...(type === 'agent' && { agentType: 'ur' }),
          ...(type === 'pool' && { poolType: 'routine' }),
          ...(type === 'task' && { taskType: 'review' }),
        },
      };

      setNodes((nds) => nds.concat(newNode));
      
      // Track workflow modification
      trackEdit({
        action: 'create',
        entityType: 'task',
        entityId: newNode.id,
        newState: newNode,
        reason: `Added ${type} node to workflow`,
      });
    },
    [setNodes, trackEdit]
  );

  const onDeleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId));
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
      
      trackEdit({
        action: 'delete',
        entityType: 'task',
        entityId: nodeId,
        reason: 'Deleted node from workflow',
      });
    },
    [setNodes, setEdges, trackEdit]
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
    setShowNodePanel(true);
  }, []);

  const updateNodeData = useCallback(
    (nodeId: string, newData: any) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
        )
      );
      
      trackEdit({
        action: 'update',
        entityType: 'task',
        entityId: nodeId,
        newState: newData,
        reason: 'Updated node properties',
      });
    },
    [setNodes, trackEdit]
  );

  const saveWorkflow = useCallback(async () => {
    const workflow: Workflow = {
      id: `workflow_${Date.now()}`,
      name: workflowName,
      description: workflowDescription,
      version: '1.0.0',
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: 'current-user',
      category: 'ur',
      nodes: nodes.map(node => ({
        id: node.id,
        type: node.type as any,
        position: node.position,
        data: node.data,
      })),
      edges: edges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: (edge.type as 'default' | 'conditional' | 'escalation') || 'default',
        data: edge.data,
      })),
      settings: {
        allowParallelExecution: true,
        maxConcurrentInstances: 10,
        enableAuditTrail: true,
        enableNotifications: true,
        retentionDays: 365,
        permissions: {
          view: ['UR', 'PA'],
          edit: ['Admin'],
          execute: ['UR', 'PA'],
          admin: ['Admin'],
        },
      },
    };

    // Save to localStorage for demo
    localStorage.setItem(`workflow_${workflow.id}`, JSON.stringify(workflow));
    
    trackEdit({
      action: 'create',
      entityType: 'task',
      entityId: workflow.id,
      newState: workflow,
      reason: 'Saved workflow configuration',
    });

    alert('Workflow saved successfully!');
  }, [nodes, edges, workflowName, workflowDescription, trackEdit]);

  const executeWorkflow = useCallback(async () => {
    setIsExecuting(true);
    
    // Simulate workflow execution
    for (const node of nodes) {
      if (node.type === 'start') {
        console.log(`Starting workflow at node: ${node.data.label}`);
        
        // Find connected nodes
        const connectedEdges = edges.filter(edge => edge.source === node.id);
        
        for (const edge of connectedEdges) {
          const targetNode = nodes.find(n => n.id === edge.target);
          if (targetNode) {
            console.log(`Routing to: ${targetNode.data.label}`);
            
            if (targetNode.type === 'pool') {
              console.log(`Adding task to ${targetNode.data.poolType} pool`);
              // Route to appropriate pool
              await routeToPool(targetNode.data.poolType, {
                workflowId: 'current-workflow',
                nodeId: targetNode.id,
                data: targetNode.data,
              });
            }
          }
        }
      }
    }
    
    setTimeout(() => {
      setIsExecuting(false);
      alert('Workflow execution completed!');
    }, 2000);
  }, [nodes, edges]);

  const routeToPool = async (poolType: string, task: any) => {
    // Simulate routing logic
    const pools: Record<string, AgentPool> = {
      priority: {
        id: 'priority-pool',
        name: 'Priority Queue',
        type: 'priority',
        description: 'High priority cases requiring immediate attention',
        agents: [
          {
            userId: 'senior-pa-1',
            name: 'Dr. Sarah Johnson',
            role: 'PA',
            skills: ['cardiac', 'emergency', 'icu'],
            capacity: 5,
            currentLoad: 2,
            availability: 'available',
            priority: 9,
            performance: {
              averageHandlingTime: 45,
              qualityScore: 95,
              completionRate: 98,
              escalationRate: 2,
            },
            schedule: {
              isOnline: true,
            },
          },
        ],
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
          overflowPoolId: 'routine-pool',
        },
      },
      routine: {
        id: 'routine-pool',
        name: 'Routine Queue',
        type: 'routine',
        description: 'Standard workflow processing',
        agents: [],
        routingStrategy: 'round_robin',
        maxQueueSize: 100,
        averageHandlingTime: 60,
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
          enableOverflow: false,
        },
      },
    };

    const pool = pools[poolType];
    if (pool) {
      console.log(`Task routed to ${pool.name}:`, task);
      
      // Find available agent
      const availableAgent = pool.agents.find(
        agent => agent.availability === 'available' && agent.currentLoad < agent.capacity
      );
      
      if (availableAgent) {
        console.log(`Assigned to agent: ${availableAgent.name}`);
      } else {
        console.log('No available agents, task queued');
      }
    }
  };

  const predefinedTemplates = [
    {
      name: 'UR Review Workflow',
      description: 'Standard utilization review process',
      nodes: [
        { type: 'start', label: 'New Case', position: { x: 100, y: 100 } },
        { type: 'agent', label: 'UR Nurse Review', agentType: 'ur', position: { x: 300, y: 100 } },
        { type: 'decision', label: 'Approve?', position: { x: 500, y: 100 } },
        { type: 'pool', label: 'PA Review Pool', poolType: 'priority', position: { x: 700, y: 50 } },
        { type: 'end', label: 'Case Closed', position: { x: 700, y: 150 } },
      ],
    },
    {
      name: 'Appeals Process',
      description: 'Multi-level appeals workflow',
      nodes: [
        { type: 'start', label: 'Appeal Filed', position: { x: 100, y: 200 } },
        { type: 'pool', label: 'Level 1 Review', poolType: 'routine', position: { x: 300, y: 200 } },
        { type: 'decision', label: 'Overturn?', position: { x: 500, y: 200 } },
        { type: 'pool', label: 'Level 2 Review', poolType: 'escalation', position: { x: 700, y: 150 } },
        { type: 'end', label: 'Final Decision', position: { x: 700, y: 250 } },
      ],
    },
  ];

  const loadTemplate = useCallback((template: any) => {
    const newNodes = template.nodes.map((node: any, index: number) => ({
      id: `${node.type}_${Date.now()}_${index}`,
      type: node.type,
      position: node.position,
      data: {
        label: node.label,
        ...(node.agentType && { agentType: node.agentType }),
        ...(node.poolType && { poolType: node.poolType }),
      },
    }));

    setNodes(newNodes);
    setEdges([]);
    setWorkflowName(template.name);
    setWorkflowDescription(template.description);
  }, [setNodes, setEdges]);

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <WorkflowIcon className="w-6 h-6 text-blue-600" />
            <div>
              <input
                type="text"
                value={workflowName}
                onChange={(e) => setWorkflowName(e.target.value)}
                className="text-xl font-bold border-none outline-none bg-transparent"
                placeholder="Workflow Name"
              />
              <input
                type="text"
                value={workflowDescription}
                onChange={(e) => setWorkflowDescription(e.target.value)}
                className="text-sm text-gray-600 border-none outline-none bg-transparent block w-full"
                placeholder="Workflow Description"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={executeWorkflow}
              disabled={isExecuting || nodes.length === 0}
              className={`flex items-center px-4 py-2 rounded-lg ${
                isExecuting || nodes.length === 0
                  ? 'bg-gray-300 text-gray-500'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {isExecuting ? (
                <Clock className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Play className="w-4 h-4 mr-2" />
              )}
              {isExecuting ? 'Executing...' : 'Execute'}
            </button>
            
            <button
              onClick={saveWorkflow}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Node Palette */}
        <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
          <h3 className="text-lg font-semibold mb-4">Node Types</h3>
          
          <div className="space-y-2 mb-6">
            {[
              { type: 'start', icon: Play, label: 'Start', color: 'green' },
              { type: 'task', icon: Square, label: 'Task', color: 'blue' },
              { type: 'decision', icon: Diamond, label: 'Decision', color: 'yellow' },
              { type: 'agent', icon: Users, label: 'Agent', color: 'purple' },
              { type: 'pool', icon: Users, label: 'Pool', color: 'orange' },
              { type: 'end', icon: Square, label: 'End', color: 'red' },
            ].map(({ type, icon: Icon, label, color }) => (
              <button
                key={type}
                onClick={() => onAddNode(type)}
                className={`w-full flex items-center px-3 py-2 rounded-lg border-2 border-${color}-300 bg-${color}-50 hover:bg-${color}-100 text-${color}-800`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {label}
              </button>
            ))}
          </div>

          <h4 className="text-md font-semibold mb-2">Templates</h4>
          <div className="space-y-2">
            {predefinedTemplates.map((template, index) => (
              <button
                key={index}
                onClick={() => loadTemplate(template)}
                className="w-full text-left px-3 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-100"
              >
                <div className="font-medium text-sm">{template.name}</div>
                <div className="text-xs text-gray-600">{template.description}</div>
              </button>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="text-md font-semibold mb-2">Workflow Stats</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Nodes:</span>
                <span>{nodes.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Connections:</span>
                <span>{edges.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Pools:</span>
                <span>{nodes.filter(n => n.type === 'pool').length}</span>
              </div>
              <div className="flex justify-between">
                <span>Agents:</span>
                <span>{nodes.filter(n => n.type === 'agent').length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
            
            <Panel position="top-right">
              <div className="bg-white p-2 rounded shadow border">
                <div className="text-xs text-gray-600">
                  Drag to connect nodes • Click nodes to edit
                </div>
              </div>
            </Panel>
          </ReactFlow>
        </div>

        {/* Properties Panel */}
        {showNodePanel && selectedNode && (
          <div className="w-80 bg-white border-l border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Node Properties</h3>
              <button
                onClick={() => setShowNodePanel(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Label
                </label>
                <input
                  type="text"
                  value={selectedNode.data.label}
                  onChange={(e) =>
                    updateNodeData(selectedNode.id, { label: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={selectedNode.data.description || ''}
                  onChange={(e) =>
                    updateNodeData(selectedNode.id, { description: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  rows={3}
                />
              </div>

              {selectedNode.type === 'agent' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Agent Type
                  </label>
                  <select
                    value={selectedNode.data.agentType}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, { agentType: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="ur">UR Nurse</option>
                    <option value="pa">Physician Advisor</option>
                    <option value="ai">AI Assistant</option>
                    <option value="system">System</option>
                  </select>
                </div>
              )}

              {selectedNode.type === 'pool' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pool Type
                  </label>
                  <select
                    value={selectedNode.data.poolType}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, { poolType: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="priority">Priority</option>
                    <option value="routine">Routine</option>
                    <option value="urgent">Urgent</option>
                    <option value="escalation">Escalation</option>
                  </select>
                </div>
              )}

              {selectedNode.type === 'task' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Task Type
                  </label>
                  <select
                    value={selectedNode.data.taskType}
                    onChange={(e) =>
                      updateNodeData(selectedNode.id, { taskType: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="review">Review</option>
                    <option value="approval">Approval</option>
                    <option value="denial">Denial</option>
                    <option value="p2p">P2P</option>
                    <option value="appeal">Appeal</option>
                  </select>
                </div>
              )}

              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={() => onDeleteNode(selectedNode.id)}
                  className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Node
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
