/**
 * PA Outcome Service
 * Handles the logic for determining when PA outcomes are needed and what types are appropriate
 */

import { db } from '@/lib/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { PAOutcomeEntry } from '@/types';

// Check if Firebase is available
const isFirebaseAvailable = db !== null;

// Mock data store for demo mode
let mockPAOutcomes: PAOutcome[] = [];

export interface PAOutcomeRules {
  taskType: string;
  requiresOutcome: boolean;
  commonOutcomes: string[];
  escalationPath: string[];
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
}

export const PA_OUTCOME_RULES: Record<string, PAOutcomeRules> = {
  'STATUS_DENIAL_REVIEW': {
    taskType: 'STATUS_DENIAL_REVIEW',
    requiresOutcome: true,
    commonOutcomes: ['Accept Denial', 'Initiate P2P', 'Schedule P2P', 'Escalate to Appeal'],
    escalationPath: ['P2P_LOG', 'APPEAL'],
    priority: 'HIGH'
  },
  'RETROSPECTIVE_DENIAL_REVIEW': {
    taskType: 'RETROSPECTIVE_DENIAL_REVIEW',
    requiresOutcome: true,
    commonOutcomes: ['Accept Denial', 'Initiate P2P', 'File Appeal', 'Provider Liability'],
    escalationPath: ['P2P_LOG', 'APPEAL'],
    priority: 'HIGH'
  },
  'LEVEL_OF_CARE_REVIEW': {
    taskType: 'LEVEL_OF_CARE_REVIEW',
    requiresOutcome: false, // Only if status change needed
    commonOutcomes: ['Maintain Current Status', 'Upgrade to IP', 'Downgrade to Obs', 'Discharge Planning'],
    escalationPath: [],
    priority: 'MEDIUM'
  },
  'PROVIDER_LIABILITY_REVIEW': {
    taskType: 'PROVIDER_LIABILITY_REVIEW',
    requiresOutcome: false, // Only if liability found
    commonOutcomes: ['No Liability', 'Provider Education', 'Documentation Gap', 'Clinical Review'],
    escalationPath: [],
    priority: 'LOW'
  },
  'CONTINUED_STAY_REVIEW': {
    taskType: 'CONTINUED_STAY_REVIEW',
    requiresOutcome: false, // Usually routine
    commonOutcomes: ['Continue Stay', 'Discharge Planning', 'SNF Placement'],
    escalationPath: [],
    priority: 'LOW'
  },
  'CONCURRENT_REVIEW': {
    taskType: 'CONCURRENT_REVIEW',
    requiresOutcome: false, // Usually routine
    commonOutcomes: ['Continue Stay', 'Discharge Planning', 'Care Coordination'],
    escalationPath: [],
    priority: 'LOW'
  }
};

export const getPAOutcomeRules = (taskType: string): PAOutcomeRules | null => {
  return PA_OUTCOME_RULES[taskType] || null;
};

export const shouldShowPAOutcomes = (taskType: string): boolean => {
  const rules = getPAOutcomeRules(taskType);
  return rules?.requiresOutcome || false;
};

export const getTaskTypeDescription = (taskType: string): string => {
  const descriptions: Record<string, string> = {
    'STATUS_DENIAL_REVIEW': 'Appeals and denial reviews typically generate PA logs with P2P and appeal escalation',
    'RETROSPECTIVE_DENIAL_REVIEW': 'Retrospective reviews often require PA intervention and appeal processes',
    'LEVEL_OF_CARE_REVIEW': 'Level of care reviews may generate PA outcomes if status changes are needed',
    'PROVIDER_LIABILITY_REVIEW': 'Provider liability cases generate outcomes when documentation gaps are identified',
    'CONTINUED_STAY_REVIEW': 'Continued stay reviews rarely require PA outcomes unless complications arise',
    'CONCURRENT_REVIEW': 'Concurrent reviews are typically routine and do not require PA outcomes'
  };
  
  return descriptions[taskType] || 'PA outcomes are conditional based on case complexity';
};

export const generateMockPAOutcomes = (
  taskId: string, 
  patientFin: string, 
  taskType: string,
  hasComplications: boolean = false
): PAOutcomeEntry[] => {
  const outcomes: PAOutcomeEntry[] = [];
  const rules = getPAOutcomeRules(taskType);
  
  if (!rules) return outcomes;
  
  // Only generate outcomes for task types that require them, or if there are complications
  if (!rules.requiresOutcome && !hasComplications) {
    return outcomes;
  }
  
  // Generate outcomes based on task type and complexity
  if (taskType === 'STATUS_DENIAL_REVIEW' || taskType === 'RETROSPECTIVE_DENIAL_REVIEW') {
    // Denial reviews typically have escalation patterns
    outcomes.push({
      id: `${taskId}_1`,
      taskId,
      patientFin,
      outcomeType: 'DENIAL_REVIEW',
      outcome: 'Schedule P2P - insurance denial inappropriate',
      notes: 'Strong clinical documentation supports medical necessity. Patient required IP level monitoring and interventions.',
      physicianName: 'Ahmad Muammar, MD, PA',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      priority: rules.priority,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
    });
    
    if (hasComplications) {
      outcomes.push({
        id: `${taskId}_2`,
        taskId,
        patientFin,
        outcomeType: 'P2P_LOG',
        outcome: 'Denial upheld - escalating to appeal',
        notes: 'P2P completed with medical director. Peer reviewer maintained denial despite strong clinical evidence.',
        physicianName: 'Pooja Verma, MD, PA',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        priority: 'HIGH',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
      });
      
      outcomes.push({
        id: `${taskId}_3`,
        taskId,
        patientFin,
        outcomeType: 'APPEAL',
        outcome: 'Submitted to independent review organization',
        notes: 'Case escalated to IRO due to inappropriate denial. Clinical documentation clearly supports IP necessity.',
        physicianName: 'Pooja Verma, MD, PA',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        priority: 'URGENT',
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
      });
    }
  }
  
  if (taskType === 'LEVEL_OF_CARE_REVIEW' && hasComplications) {
    outcomes.push({
      id: `${taskId}_4`,
      taskId,
      patientFin,
      outcomeType: 'OBS_REVIEW',
      outcome: 'Upgrade to IP - continued monitoring required',
      notes: 'Patient condition requires IP level care. Ongoing clinical instability and intervention needs.',
      physicianName: 'Manoj Gurung, MD, PA',
      timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000), // 18 hours ago
      priority: 'MEDIUM',
      createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 18 * 60 * 60 * 1000)
    });
  }
  
  if (taskType === 'PROVIDER_LIABILITY_REVIEW' && hasComplications) {
    outcomes.push({
      id: `${taskId}_5`,
      taskId,
      patientFin,
      outcomeType: 'DENIAL_REVIEW',
      outcome: 'Provider liability identified - documentation education needed',
      notes: 'Medical necessity criteria not clearly documented in initial assessment. Recommend physician education.',
      physicianName: 'Sarah Johnson, MD, PA',
      timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000), // 30 hours ago
      priority: 'LOW',
      createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 30 * 60 * 60 * 1000)
    });
  }
  
  return outcomes.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
};

// Legacy interfaces for backward compatibility
export interface PAOutcome {
  id: string;
  patientFin: string;
  patientName: string;
  taskType: 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW';
  outcome: string;
  freeTextNote: string;
  physicianAdvisor: string;
  timestamp: Date;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ESCALATED';
  payer?: string;
  los?: number;
  admissionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePAOutcomeData {
  patientFin: string;
  patientName: string;
  taskType: 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW';
  outcome: string;
  freeTextNote: string;
  physicianAdvisor: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ESCALATED';
  payer?: string;
  los?: number;
  admissionDate?: Date;
}

export interface UpdatePAOutcomeData {
  outcome?: string;
  freeTextNote?: string;
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ESCALATED';
  priority?: 'HIGH' | 'MEDIUM' | 'LOW';
}

export class PAOutcomeService {
  private static readonly COLLECTION_NAME = 'pa-outcomes';

  // Generate mock ID
  private static generateMockId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  // Initialize mock data if needed
  private static initializeMockData(): void {
    if (mockPAOutcomes.length === 0) {
      // Add some sample PA outcomes for demo
      mockPAOutcomes = [
        {
          id: 'mock_1',
          patientFin: 'FIN123456',
          patientName: 'Smith, John',
          taskType: 'APPEALS_DENIALS',
          outcome: 'P2P scheduled with medical director',
          freeTextNote: 'Insurance denial for IP admission. Strong clinical documentation supports medical necessity.',
          physicianAdvisor: 'Ahmad Muammar, MD',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          priority: 'HIGH',
          status: 'IN_PROGRESS',
          payer: 'BlueCross BlueShield',
          los: 3,
          admissionDate: new Date(Date.now() - 72 * 60 * 60 * 1000),
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
          updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
        },
        {
          id: 'mock_2',
          patientFin: 'FIN789012',
          patientName: 'Johnson, Mary',
          taskType: 'OBS_REVIEW',
          outcome: 'Status upgraded to inpatient',
          freeTextNote: 'Patient requires continued monitoring and IV interventions. Meeting IP criteria.',
          physicianAdvisor: 'Pooja Verma, MD',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
          priority: 'MEDIUM',
          status: 'COMPLETED',
          payer: 'Medicare',
          los: 2,
          admissionDate: new Date(Date.now() - 48 * 60 * 60 * 1000),
          createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
          updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
        }
      ];
    }
  }

  /**
   * Create a new PA outcome record
   */
  static async createPAOutcome(data: CreatePAOutcomeData): Promise<PAOutcome> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        const now = new Date();
        const newOutcome: PAOutcome = {
          id: this.generateMockId(),
          ...data,
          timestamp: now,
          createdAt: now,
          updatedAt: now
        };
        mockPAOutcomes.push(newOutcome);
        return newOutcome;
      }

      // Firebase implementation
      const now = new Date();
      const paOutcomeData = {
        ...data,
        timestamp: Timestamp.fromDate(now),
        createdAt: Timestamp.fromDate(now),
        updatedAt: Timestamp.fromDate(now),
        admissionDate: data.admissionDate ? Timestamp.fromDate(data.admissionDate) : null
      };

      const docRef = await addDoc(collection(db!, this.COLLECTION_NAME), paOutcomeData);
      
      return {
        id: docRef.id,
        ...data,
        timestamp: now,
        createdAt: now,
        updatedAt: now
      };
    } catch (error) {
      console.error('Error creating PA outcome:', error);
      throw new Error('Failed to create PA outcome');
    }
  }

  /**
   * Get all PA outcomes, sorted by timestamp (earliest first)
   */
  static async getAllPAOutcomes(): Promise<PAOutcome[]> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        return [...mockPAOutcomes].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }

      // Firebase implementation
      const q = query(
        collection(db!, this.COLLECTION_NAME),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          admissionDate: data.admissionDate?.toDate() || undefined
        } as PAOutcome;
      });
    } catch (error) {
      console.error('Error fetching PA outcomes:', error);
      throw new Error('Failed to fetch PA outcomes');
    }
  }

  /**
   * Get PA outcomes by type
   */
  static async getPAOutcomesByType(taskType: 'P2P' | 'APPEALS_DENIALS' | 'OBS_REVIEW'): Promise<PAOutcome[]> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        return mockPAOutcomes
          .filter(outcome => outcome.taskType === taskType)
          .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }

      // Firebase implementation
      const q = query(
        collection(db!, this.COLLECTION_NAME),
        where('taskType', '==', taskType),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          admissionDate: data.admissionDate?.toDate() || undefined
        } as PAOutcome;
      });
    } catch (error) {
      console.error('Error fetching PA outcomes by type:', error);
      throw new Error('Failed to fetch PA outcomes by type');
    }
  }

  /**
   * Get PA outcomes by physician advisor
   */
  static async getPAOutcomesByPhysician(physicianAdvisor: string): Promise<PAOutcome[]> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        return mockPAOutcomes
          .filter(outcome => outcome.physicianAdvisor === physicianAdvisor)
          .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }

      // Firebase implementation
      const q = query(
        collection(db!, this.COLLECTION_NAME),
        where('physicianAdvisor', '==', physicianAdvisor),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          admissionDate: data.admissionDate?.toDate() || undefined
        } as PAOutcome;
      });
    } catch (error) {
      console.error('Error fetching PA outcomes by physician:', error);
      throw new Error('Failed to fetch PA outcomes by physician');
    }
  }

  /**
   * Get PA outcomes by patient FIN
   */
  static async getPAOutcomesByPatient(patientFin: string): Promise<PAOutcome[]> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        return mockPAOutcomes
          .filter(outcome => outcome.patientFin === patientFin)
          .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }

      // Firebase implementation
      const q = query(
        collection(db!, this.COLLECTION_NAME),
        where('patientFin', '==', patientFin),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          admissionDate: data.admissionDate?.toDate() || undefined
        } as PAOutcome;
      });
    } catch (error) {
      console.error('Error fetching PA outcomes by patient:', error);
      throw new Error('Failed to fetch PA outcomes by patient');
    }
  }

  /**
   * Update a PA outcome
   */
  static async updatePAOutcome(id: string, data: UpdatePAOutcomeData): Promise<void> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        const index = mockPAOutcomes.findIndex(outcome => outcome.id === id);
        if (index !== -1) {
          mockPAOutcomes[index] = {
            ...mockPAOutcomes[index],
            ...data,
            updatedAt: new Date()
          };
        }
        return;
      }

      // Firebase implementation
      const docRef = doc(db!, this.COLLECTION_NAME, id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.fromDate(new Date())
      });
    } catch (error) {
      console.error('Error updating PA outcome:', error);
      throw new Error('Failed to update PA outcome');
    }
  }

  /**
   * Delete a PA outcome
   */
  static async deletePAOutcome(id: string): Promise<void> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        const index = mockPAOutcomes.findIndex(outcome => outcome.id === id);
        if (index !== -1) {
          mockPAOutcomes.splice(index, 1);
        }
        return;
      }

      // Firebase implementation
      const docRef = doc(db!, this.COLLECTION_NAME, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting PA outcome:', error);
      throw new Error('Failed to delete PA outcome');
    }
  }

  /**
   * Get recent PA outcomes (last 30 days)
   */
  static async getRecentPAOutcomes(days: number = 30): Promise<PAOutcome[]> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        return mockPAOutcomes
          .filter(outcome => outcome.timestamp >= cutoffDate)
          .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }

      // Firebase implementation
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      
      const q = query(
        collection(db!, this.COLLECTION_NAME),
        where('timestamp', '>=', Timestamp.fromDate(cutoffDate)),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          admissionDate: data.admissionDate?.toDate() || undefined
        } as PAOutcome;
      });
    } catch (error) {
      console.error('Error fetching recent PA outcomes:', error);
      throw new Error('Failed to fetch recent PA outcomes');
    }
  }

  /**
   * Get PA outcomes by status
   */
  static async getPAOutcomesByStatus(status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ESCALATED'): Promise<PAOutcome[]> {
    try {
      if (!isFirebaseAvailable) {
        // Mock implementation
        this.initializeMockData();
        return mockPAOutcomes
          .filter(outcome => outcome.status === status)
          .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }

      // Firebase implementation
      const q = query(
        collection(db!, this.COLLECTION_NAME),
        where('status', '==', status),
        orderBy('timestamp', 'asc')
      );
      
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          admissionDate: data.admissionDate?.toDate() || undefined
        } as PAOutcome;
      });
    } catch (error) {
      console.error('Error fetching PA outcomes by status:', error);
      throw new Error('Failed to fetch PA outcomes by status');
    }
  }

  /**
   * Get PA outcomes summary statistics
   */
  static async getPAOutcomesSummary(): Promise<{
    totalOutcomes: number;
    byType: Record<string, number>;
    byStatus: Record<string, number>;
    byPriority: Record<string, number>;
  }> {
    try {
      const outcomes = await this.getAllPAOutcomes();
      
      const summary = {
        totalOutcomes: outcomes.length,
        byType: {} as Record<string, number>,
        byStatus: {} as Record<string, number>,
        byPriority: {} as Record<string, number>
      };

      outcomes.forEach(outcome => {
        // Count by type
        summary.byType[outcome.taskType] = (summary.byType[outcome.taskType] || 0) + 1;
        
        // Count by status
        summary.byStatus[outcome.status] = (summary.byStatus[outcome.status] || 0) + 1;
        
        // Count by priority
        summary.byPriority[outcome.priority] = (summary.byPriority[outcome.priority] || 0) + 1;
      });

      return summary;
    } catch (error) {
      console.error('Error fetching PA outcomes summary:', error);
      throw new Error('Failed to fetch PA outcomes summary');
    }
  }
}
