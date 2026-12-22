// UR Task Generation Service
// Place in src/services/urTaskGenerationService.ts

import { 
  ED_ENTRY_RULES, 
  CONTINUED_STAY_RULES, 
  DENIALS_WORKFLOW_RULES, 
  SURGERY_WORKFLOW_RULES,
  READMISSION_DENIAL_RULES,
  WORKFLOW_PRIORITY_MATRIX,
  WorkflowRule 
} from '../config/urWorkflowRules';

export interface Patient {
  fin: string;
  mrn: string;
  name: string;
  room?: string;
  admissionDate: Date;
  status: 'INPATIENT' | 'OBSERVATION' | 'EMERGENCY' | 'DISCHARGED';
  payer: string;
  diagnosis: string;
  attending: string;
  los: number; // in hours
}

export interface GeneratedTask {
  id: string;
  ruleId: string;
  type: 'ed_entry' | 'continued_stay' | 'denials' | 'surgery' | 'readmission';
  priority: 'high' | 'medium' | 'low' | 'critical';
  status: 'pending' | 'active' | 'completed' | 'overdue';
  patient: Patient;
  workflow: {
    step: string;
    deadline: Date;
    assignedTo: string[];
    notes: string;
    actions: string[];
  };
  metrics: {
    createdAt: Date;
    expectedCompletion?: Date;
    actualCompletion?: Date;
    outcome?: string;
  };
}

export class URTaskGenerationService {
  private static instance: URTaskGenerationService;
  private activeTasks: GeneratedTask[] = [];
  private completedTasks: GeneratedTask[] = [];

  public static getInstance(): URTaskGenerationService {
    if (!URTaskGenerationService.instance) {
      URTaskGenerationService.instance = new URTaskGenerationService();
    }
    return URTaskGenerationService.instance;
  }

  /**
   * Main task generation engine - processes patient data against all workflow rules
   */
  public generateTasksForPatient(patient: Patient): GeneratedTask[] {
    const generatedTasks: GeneratedTask[] = [];

    // Apply ED Entry Rules
    if (this.shouldApplyEDRules(patient)) {
      const edTasks = this.applyWorkflowRules(patient, ED_ENTRY_RULES, 'ed_entry');
      generatedTasks.push(...edTasks);
    }

    // Apply Continued Stay Rules
    if (this.shouldApplyContinuedStayRules(patient)) {
      const csTasks = this.applyWorkflowRules(patient, CONTINUED_STAY_RULES, 'continued_stay');
      generatedTasks.push(...csTasks);
    }

    // Apply Surgery Rules
    if (this.shouldApplySurgeryRules(patient)) {
      const surgeryTasks = this.applyWorkflowRules(patient, SURGERY_WORKFLOW_RULES, 'surgery');
      generatedTasks.push(...surgeryTasks);
    }

    // Add to active tasks
    this.activeTasks.push(...generatedTasks);

    return generatedTasks;
  }

  /**
   * Process denial-specific workflow
   */
  public processDenial(denialData: {
    patient: Patient;
    denialType: 'LOC' | 'MEDICAL_NECESSITY' | 'READMISSION';
    source: 'EDI' | 'PORTAL' | 'FAX';
    payerReference: string;
    reasonCodes: string[];
    deadline: Date;
  }): GeneratedTask[] {
    const generatedTasks: GeneratedTask[] = [];

    if (denialData.denialType === 'READMISSION') {
      const readmissionTasks = this.applyWorkflowRules(
        denialData.patient, 
        READMISSION_DENIAL_RULES, 
        'readmission'
      );
      generatedTasks.push(...readmissionTasks);
    }

    const denialTasks = this.applyWorkflowRules(
      denialData.patient, 
      DENIALS_WORKFLOW_RULES, 
      'denials'
    );
    generatedTasks.push(...denialTasks);

    // Add denial-specific metadata
    generatedTasks.forEach(task => {
      task.workflow.notes += ` | Denial Type: ${denialData.denialType} | Source: ${denialData.source} | Ref: ${denialData.payerReference}`;
    });

    this.activeTasks.push(...generatedTasks);
    return generatedTasks;
  }

  /**
   * Apply workflow rules to patient data
   */
  private applyWorkflowRules(
    patient: Patient, 
    rules: WorkflowRule[], 
    taskType: GeneratedTask['type']
  ): GeneratedTask[] {
    const tasks: GeneratedTask[] = [];

    for (const rule of rules) {
      if (this.evaluateRuleConditions(patient, rule)) {
        const task: GeneratedTask = {
          id: `${taskType}_${patient.fin}_${rule.id}_${Date.now()}`,
          ruleId: rule.id,
          type: taskType,
          priority: rule.priority,
          status: 'pending',
          patient,
          workflow: {
            step: rule.name,
            deadline: this.calculateDeadline(rule.deadline),
            assignedTo: rule.assignTo,
            notes: rule.description,
            actions: rule.actions
          },
          metrics: {
            createdAt: new Date(),
            expectedCompletion: this.calculateDeadline(rule.deadline)
          }
        };

        // Check if task is already overdue
        if (task.workflow.deadline < new Date()) {
          task.status = 'overdue';
          task.priority = 'critical';
        }

        tasks.push(task);
      }
    }

    return tasks;
  }

  /**
   * Evaluate rule conditions against patient data
   */
  private evaluateRuleConditions(patient: Patient, rule: WorkflowRule): boolean {
    // Simplified rule evaluation - in production, this would be more sophisticated
    for (const condition of rule.conditions) {
      if (condition.includes('status = "OBSERVATION"') && patient.status !== 'OBSERVATION') {
        return false;
      }
      if (condition.includes('status = "INPATIENT"') && patient.status !== 'INPATIENT') {
        return false;
      }
      if (condition.includes('payer = "MEDICARE"') && patient.payer !== 'MEDICARE') {
        return false;
      }
      if (condition.includes('los_hours > 48') && patient.los <= 48) {
        return false;
      }
      // Add more condition evaluations as needed
    }
    return true;
  }

  /**
   * Determine if ED rules should apply
   */
  private shouldApplyEDRules(patient: Patient): boolean {
    const admissionAge = (Date.now() - patient.admissionDate.getTime()) / (1000 * 60 * 60); // hours
    return admissionAge < 24 && (patient.status === 'OBSERVATION' || patient.status === 'INPATIENT');
  }

  /**
   * Determine if continued stay rules should apply
   */
  private shouldApplyContinuedStayRules(patient: Patient): boolean {
    return patient.los > 24 && patient.status !== 'DISCHARGED';
  }

  /**
   * Determine if surgery rules should apply
   */
  private shouldApplySurgeryRules(patient: Patient): boolean {
    // This would integrate with surgery scheduling system
    // For now, simple check based on diagnosis
    return patient.diagnosis.toLowerCase().includes('surgery') || 
           patient.diagnosis.toLowerCase().includes('surgical') ||
           patient.diagnosis.toLowerCase().includes('procedure');
  }

  /**
   * Calculate deadline based on hours from now
   */
  private calculateDeadline(hours?: number): Date {
    const deadline = new Date();
    deadline.setHours(deadline.getHours() + (hours || 24));
    return deadline;
  }

  /**
   * Update task status
   */
  public updateTaskStatus(taskId: string, status: GeneratedTask['status'], outcome?: string): boolean {
    const task = this.activeTasks.find(t => t.id === taskId);
    if (!task) return false;

    task.status = status;
    if (outcome) {
      task.metrics.outcome = outcome;
    }

    if (status === 'completed') {
      task.metrics.actualCompletion = new Date();
      // Move to completed tasks
      this.completedTasks.push(task);
      this.activeTasks = this.activeTasks.filter(t => t.id !== taskId);
    }

    return true;
  }

  /**
   * Get active tasks with filtering and sorting
   */
  public getActiveTasks(filters?: {
    type?: GeneratedTask['type'];
    priority?: GeneratedTask['priority'];
    assignedTo?: string;
    overdue?: boolean;
  }): GeneratedTask[] {
    let tasks = [...this.activeTasks];

    if (filters) {
      if (filters.type) {
        tasks = tasks.filter(t => t.type === filters.type);
      }
      if (filters.priority) {
        tasks = tasks.filter(t => t.priority === filters.priority);
      }
      if (filters.assignedTo) {
        tasks = tasks.filter(t => t.workflow.assignedTo.includes(filters.assignedTo!));
      }
      if (filters.overdue) {
        tasks = tasks.filter(t => t.workflow.deadline < new Date());
      }
    }

    // Sort by priority and deadline
    return tasks.sort((a, b) => {
      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      const aPriority = priorityOrder[a.priority] ?? 4;
      const bPriority = priorityOrder[b.priority] ?? 4;
      
      if (aPriority !== bPriority) {
        return aPriority - bPriority;
      }
      
      return a.workflow.deadline.getTime() - b.workflow.deadline.getTime();
    });
  }

  /**
   * Get workflow metrics
   */
  public getWorkflowMetrics(): {
    totalActive: number;
    overdue: number;
    completedToday: number;
    averageCompletionTime: number;
    byType: Record<string, number>;
    byPriority: Record<string, number>;
  } {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const overdueTasks = this.activeTasks.filter(t => t.workflow.deadline < now);
    const completedToday = this.completedTasks.filter(t => 
      t.metrics.actualCompletion && t.metrics.actualCompletion >= todayStart
    );

    // Calculate average completion time
    const completedWithTimes = this.completedTasks.filter(t => 
      t.metrics.actualCompletion && t.metrics.createdAt
    );
    const avgCompletionTime = completedWithTimes.length > 0 
      ? completedWithTimes.reduce((sum, task) => {
          const duration = task.metrics.actualCompletion!.getTime() - task.metrics.createdAt.getTime();
          return sum + duration;
        }, 0) / completedWithTimes.length / (1000 * 60 * 60) // Convert to hours
      : 0;

    // Count by type and priority
    const byType: Record<string, number> = {};
    const byPriority: Record<string, number> = {};

    this.activeTasks.forEach(task => {
      byType[task.type] = (byType[task.type] || 0) + 1;
      byPriority[task.priority] = (byPriority[task.priority] || 0) + 1;
    });

    return {
      totalActive: this.activeTasks.length,
      overdue: overdueTasks.length,
      completedToday: completedToday.length,
      averageCompletionTime: Math.round(avgCompletionTime * 100) / 100,
      byType,
      byPriority
    };
  }

  /**
   * Simulate batch processing from hospital data feeds
   */
  public processBatchUpdate(patients: Patient[]): {
    tasksGenerated: number;
    tasksUpdated: number;
    errors: string[];
  } {
    const results = {
      tasksGenerated: 0,
      tasksUpdated: 0,
      errors: [] as string[]
    };

    for (const patient of patients) {
      try {
        const newTasks = this.generateTasksForPatient(patient);
        results.tasksGenerated += newTasks.length;
      } catch (error) {
        results.errors.push(`Error processing patient ${patient.fin}: ${String(error)}`);
      }
    }

    return results;
  }
}

export default URTaskGenerationService;
