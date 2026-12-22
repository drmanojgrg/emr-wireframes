// Workflow types and interfaces
export interface WorkflowCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'contains' | 'exists';
  value: any;
  logical?: 'and' | 'or';
}

export interface WorkflowRouting {
  strategy: 'round_robin' | 'priority' | 'skill_based' | 'load_balanced';
  criteria: {
    userRole?: string[];
    skills?: string[];
    department?: string[];
    availability?: boolean;
    workload?: number;
  };
  fallback?: string; // Node ID for fallback routing
}

export interface WorkflowTiming {
  estimatedDuration?: number; // in minutes
  slaTime?: number; // in minutes
  escalationTime?: number; // in minutes
  scheduleConstraints?: {
    workingHours?: boolean;
    daysOfWeek?: number[];
    specificTimes?: string[];
  };
}

export interface WorkflowEscalation {
  triggers: ('timeout' | 'rejection' | 'complexity' | 'priority')[];
  targetRole: 'supervisor' | 'director' | 'chief_medical_officer';
  escalationPath: string[]; // Array of node IDs
}

export interface NodeData {
  label: string;
  description?: string;
  agentType?: 'ur' | 'pa' | 'ai' | 'system';
  poolType?: 'priority' | 'routine' | 'urgent' | 'escalation';
  taskType?: 'review' | 'approval' | 'documentation' | 'calculation' | 'notification' | 'data_validation';
  conditions?: WorkflowCondition[];
  routing?: WorkflowRouting;
  timing?: WorkflowTiming;
  escalation?: WorkflowEscalation;
  requiresAgent?: boolean;
  poolId?: string;
  priority?: number;
  requiredSkills?: string[];
  estimatedDuration?: number;
  decisionLogic?: string | any;
  notificationType?: string;
  recipient?: string;
  formula?: string;
  complexity?: 'simple' | 'routine' | 'complex';
}

export interface WorkflowNode {
  id: string;
  type: 'start' | 'end' | 'task' | 'decision' | 'agent' | 'pool';
  position: { x: number; y: number };
  data: NodeData;
  measured?: { width: number; height: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  type?: 'default' | 'conditional' | 'escalation';
  data?: {
    condition?: string;
    label?: string;
    priority?: 'high' | 'medium' | 'low';
    isDefault?: boolean;
  };
}

export interface WorkflowRouting {
  strategy: 'round_robin' | 'priority' | 'skill_based' | 'load_balanced';
  criteria: {
    userRole?: string[];
    skills?: string[];
    department?: string[];
    availability?: boolean;
    workload?: number;
  };
  fallback?: string; // Node ID for fallback routing
}

export interface WorkflowTimeout {
  duration: number; // in minutes
  action: 'escalate' | 'reassign' | 'notify' | 'auto_complete';
  targetNodeId?: string;
  notificationMessage?: string;
}

export interface WorkflowEscalation {
  triggers: ('timeout' | 'rejection' | 'complexity' | 'priority')[];
  targetRole: 'supervisor' | 'director' | 'chief_medical_officer';
  escalationPath: string[]; // Array of node IDs
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  version: string;
  status: 'draft' | 'active' | 'inactive' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  category: 'ur' | 'pa' | 'appeals' | 'surgical' | 'p2p' | 'reporting';
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  variables?: WorkflowVariable[];
  settings: WorkflowSettings;
}

export interface WorkflowVariable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'object';
  defaultValue?: any;
  required?: boolean;
  description?: string;
}

export interface WorkflowSettings {
  allowParallelExecution: boolean;
  maxConcurrentInstances: number;
  enableAuditTrail: boolean;
  enableNotifications: boolean;
  retentionDays: number;
  permissions: {
    view: string[];
    edit: string[];
    execute: string[];
    admin: string[];
  };
}

// Workflow execution types
export type WorkflowInstanceStatus = 'draft' | 'running' | 'paused' | 'completed' | 'failed' | 'cancelled';

export interface WorkflowDefinition {
  id: string;
  name: string;
  description?: string;
  version: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  metadata: Record<string, any>;
}

export interface WorkflowInstance {
  id: string;
  name: string;
  description?: string;
  version: string;
  status: WorkflowInstanceStatus;
  definition: WorkflowDefinition;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  currentStep?: string;
  variables: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  ownerId: string;
  assignedAgent?: string;
  priority: number;
  metadata: Record<string, any>;
}

export interface WorkflowHistoryEntry {
  nodeId: string;
  action: 'started' | 'completed' | 'skipped' | 'failed' | 'escalated';
  timestamp: Date;
  userId: string;
  duration?: number; // in milliseconds
  notes?: string;
  data?: Record<string, any>;
}

// Agent Pool types
export interface AgentPool {
  id: string;
  name: string;
  type: 'priority' | 'routine' | 'urgent' | 'escalation' | 'specialist';
  description: string;
  agents: PoolAgent[];
  routingStrategy: 'round_robin' | 'priority' | 'skill_based' | 'load_balanced' | 'availability';
  maxQueueSize: number;
  averageHandlingTime: number; // in minutes
  slaTarget: number; // in minutes
  escalationThreshold: number; // in minutes
  workingHours: {
    start: string; // HH:MM
    end: string; // HH:MM
    timezone: string;
    daysOfWeek: number[]; // 0-6, Sunday-Saturday
  };
  settings: {
    autoAssignment: boolean;
    allowReassignment: boolean;
    requireSkillMatch: boolean;
    enableOverflow: boolean;
    overflowPoolId?: string;
  };
}

export interface PoolAgent {
  userId: string;
  name: string;
  role: 'UR' | 'PA' | 'Admin';
  skills: string[];
  capacity: number; // max concurrent tasks
  currentLoad: number; // current number of tasks
  availability: 'available' | 'busy' | 'away' | 'offline';
  priority: number; // 1-10, higher = higher priority
  performance: {
    averageHandlingTime: number;
    qualityScore: number;
    completionRate: number;
    escalationRate: number;
  };
  schedule: {
    isOnline: boolean;
    nextAvailable?: Date;
    shiftEnd?: Date;
  };
}

// Task routing and queue types
export interface TaskQueue {
  poolId: string;
  items: QueuedTask[];
  maxSize: number;
  strategy: 'fifo' | 'priority' | 'deadline' | 'complexity';
  metrics: {
    averageWaitTime: number;
    throughput: number;
    backlogSize: number;
    slaViolations: number;
  };
}

export interface QueuedTask {
  id: string;
  workflowInstanceId: string;
  nodeId: string;
  type: string;
  priority: number;
  data: any;
  createdAt: Date;
  assignedPoolId: string;
  assignedAgent?: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'failed';
  slaDeadline: Date;
  completedAt?: Date;
  estimatedDuration?: number;
  actualDuration?: number;
  requiredSkills: string[];
  metadata?: Record<string, any>;
}

// Workflow templates for common healthcare scenarios
export interface WorkflowTemplate {
  id: string;
  name: string;
  category: 'ur' | 'pa' | 'appeals' | 'surgical' | 'p2p' | 'reporting';
  description: string;
  version: string;
  template: Partial<Workflow>;
  variables: WorkflowTemplateVariable[];
  instructions: string[];
  tags: string[];
}

export interface WorkflowTemplateVariable {
  name: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'select' | 'multi-select';
  required: boolean;
  defaultValue?: any;
  options?: { label: string; value: any }[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    custom?: string;
  };
}
