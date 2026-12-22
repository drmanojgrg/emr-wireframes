// Mock Firebase Service for Demo Mode
// This service provides realistic hospital data for development and demo purposes

import { 
  Task, 
  Patient, 
  PANoteEntry, 
  P2PActivityLog, 
  ClinicalCriteria, 
  PAOutcome,
  TaskType
} from '@/types';
import { comprehensiveHospitalData } from '@/utils/comprehensiveHospitalData';

// Use comprehensive hospital data with 100% PA involvement
const hospitalData = comprehensiveHospitalData;

export class FirebaseService {
  // Task Management
  static async getTasks(): Promise<Task[]> {
    // Return all generated tasks from hospital data
    return hospitalData.tasks.sort((a, b) => 
      new Date(b.assignedDate).getTime() - new Date(a.assignedDate).getTime()
    );
  }

  static async getTaskById(id: string): Promise<Task | null> {
    return hospitalData.tasks.find(task => task.id === id) || null;
  }

  static async getTasksByPatient(patientFin: string): Promise<Task[]> {
    return hospitalData.tasks.filter(task => task.patientFin === patientFin);
  }

  static async getTasksByType(taskType: TaskType): Promise<Task[]> {
    return hospitalData.tasks.filter(task => task.taskType === taskType);
  }

  static async getTasksByStatus(status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'): Promise<Task[]> {
    return hospitalData.tasks.filter(task => task.status === status);
  }

  static async updateTask(taskId: string, updates: Partial<Task>): Promise<Task> {
    const taskIndex = hospitalData.tasks.findIndex(task => task.id === taskId);
    if (taskIndex === -1) {
      throw new Error(`Task with ID ${taskId} not found`);
    }
    
    hospitalData.tasks[taskIndex] = { 
      ...hospitalData.tasks[taskIndex], 
      ...updates,
      updatedAt: new Date()
    };
    
    return hospitalData.tasks[taskIndex];
  }

  static async completeTask(taskId: string, outcome: PAOutcome, notes: string): Promise<Task> {
    return this.updateTask(taskId, {
      status: 'COMPLETED',
      completedDate: new Date(),
      paOutcome: outcome,
      paNotes: notes
    });
  }

  // Patient Management
  static async getPatients(): Promise<Patient[]> {
    return hospitalData.patients;
  }

  static async getPatientByFin(fin: string): Promise<Patient | null> {
    return hospitalData.patients.find(patient => patient.fin === fin) || null;
  }

  static async getPatientsByStatus(status: 'IP' | 'OBS' | 'DISCHARGED'): Promise<Patient[]> {
    return hospitalData.patients.filter(patient => patient.currentStatus === status);
  }

  // PA Notes Management
  static async getPANotes(taskId: string): Promise<PANoteEntry[]> {
    return hospitalData.paNotes.filter(note => note.taskId === taskId);
  }

  static async savePANote(note: Omit<PANoteEntry, 'id' | 'createdAt' | 'updatedAt' | 'version'>): Promise<PANoteEntry> {
    const newNote: PANoteEntry = {
      ...note,
      id: `pa-note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1
    };
    
    hospitalData.paNotes.push(newNote);
    return newNote;
  }

  static async updatePANote(noteId: string, updates: Partial<PANoteEntry>): Promise<PANoteEntry> {
    const noteIndex = hospitalData.paNotes.findIndex(note => note.id === noteId);
    if (noteIndex === -1) {
      throw new Error(`PA Note with ID ${noteId} not found`);
    }
    
    hospitalData.paNotes[noteIndex] = {
      ...hospitalData.paNotes[noteIndex],
      ...updates,
      updatedAt: new Date(),
      version: (hospitalData.paNotes[noteIndex].version || 1) + 1
    };
    
    return hospitalData.paNotes[noteIndex];
  }

  // P2P Activity Management
  static async getP2PActivityLogs(patientFin?: string): Promise<P2PActivityLog[]> {
    if (patientFin) {
      return hospitalData.p2pLogs.filter(log => log.patientFin === patientFin);
    }
    return hospitalData.p2pLogs.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  static async createP2PActivityLog(log: Omit<P2PActivityLog, 'id' | 'createdAt' | 'updatedAt'>): Promise<P2PActivityLog> {
    const newLog: P2PActivityLog = {
      ...log,
      id: `p2p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    hospitalData.p2pLogs.push(newLog);
    return newLog;
  }

  // Clinical Criteria Management
  static async getClinicalCriteria(patientFin: string): Promise<ClinicalCriteria[]> {
    // Since ClinicalCriteria doesn't have patientFin, we'll match by tasks
    const patientTasks = hospitalData.tasks.filter(task => task.patientFin === patientFin);
    
    // For mock data, we'll return all criteria (in real implementation, this would be filtered)
    return hospitalData.clinicalCriteria.slice(0, Math.min(5, patientTasks.length)); // Return sample criteria
  }

  static async updateClinicalCriteria(
    criteriaIndex: number, 
    updates: Partial<ClinicalCriteria>
  ): Promise<ClinicalCriteria> {
    if (criteriaIndex < 0 || criteriaIndex >= hospitalData.clinicalCriteria.length) {
      throw new Error(`Clinical Criteria index ${criteriaIndex} out of bounds`);
    }
    
    hospitalData.clinicalCriteria[criteriaIndex] = {
      ...hospitalData.clinicalCriteria[criteriaIndex],
      ...updates,
      lastReviewDate: new Date()
    };
    
    return hospitalData.clinicalCriteria[criteriaIndex];
  }

  // Analytics and Reporting
  static async getTaskMetrics(): Promise<{
    totalTasks: number;
    pendingTasks: number;
    completedTasks: number;
    tasksByType: Record<TaskType, number>;
    avgCompletionTime: number;
  }> {
    const tasks = hospitalData.tasks;
    const completed = tasks.filter(t => t.status === 'COMPLETED');
    const pending = tasks.filter(t => t.status === 'PENDING');
    
    const tasksByType = tasks.reduce((acc, task) => {
      acc[task.taskType] = (acc[task.taskType] || 0) + 1;
      return acc;
    }, {} as Record<TaskType, number>);

    const avgCompletionTime = completed.length > 0 
      ? completed.reduce((sum, task) => {
          if (task.completedDate && task.assignedDate) {
            return sum + (new Date(task.completedDate).getTime() - new Date(task.assignedDate).getTime());
          }
          return sum;
        }, 0) / completed.length / (1000 * 60 * 60) // Convert to hours
      : 0;

    return {
      totalTasks: tasks.length,
      pendingTasks: pending.length,
      completedTasks: completed.length,
      tasksByType,
      avgCompletionTime
    };
  }

  static async getHospitalMetrics(): Promise<typeof hospitalData.summary.metrics> {
    return hospitalData.summary.metrics;
  }

  // Search and Filter
  static async searchTasks(query: string): Promise<Task[]> {
    const lowercaseQuery = query.toLowerCase();
    return hospitalData.tasks.filter(task => 
      task.title.toLowerCase().includes(lowercaseQuery) ||
      task.patientFin.toLowerCase().includes(lowercaseQuery) ||
      task.urNotes?.toLowerCase().includes(lowercaseQuery) ||
      task.paNotes?.toLowerCase().includes(lowercaseQuery)
    );
  }

  static async searchPatients(query: string): Promise<Patient[]> {
    const lowercaseQuery = query.toLowerCase();
    return hospitalData.patients.filter(patient => 
      patient.firstName.toLowerCase().includes(lowercaseQuery) ||
      patient.lastName.toLowerCase().includes(lowercaseQuery) ||
      patient.fin.toLowerCase().includes(lowercaseQuery) ||
      patient.mrn.toLowerCase().includes(lowercaseQuery)
    );
  }

  // Utility Methods
  static async exportData(): Promise<{
    patients: Patient[];
    tasks: Task[];
    paNotes: PANoteEntry[];
    p2pLogs: P2PActivityLog[];
    clinicalCriteria: ClinicalCriteria[];
  }> {
    return {
      patients: hospitalData.patients,
      tasks: hospitalData.tasks,
      paNotes: hospitalData.paNotes,
      p2pLogs: hospitalData.p2pLogs,
      clinicalCriteria: hospitalData.clinicalCriteria
    };
  }

  static getDataSummary(): typeof hospitalData.summary {
    return hospitalData.summary;
  }
}

export default FirebaseService;
