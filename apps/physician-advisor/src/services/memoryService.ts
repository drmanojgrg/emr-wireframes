export interface EditMemory {
  id?: string;
  timestamp: Date;
  userId: string;
  userRole: 'UR' | 'PA' | 'Admin';
  action: 'create' | 'update' | 'delete' | 'review' | 'approve' | 'deny';
  entityType: 'patient' | 'case' | 'appeal' | 'task' | 'outcome' | 'p2p' | 'surgical_auth';
  entityId: string;
  fieldChanges: FieldChange[];
  previousState?: any;
  newState?: any;
  reason?: string;
  clinical_notes?: string;
  ai_assistance?: AIAssistance;
  compliance_check?: ComplianceCheck;
  session_id: string;
  ip_address?: string;
  user_agent?: string;
}

export interface FieldChange {
  field: string;
  oldValue: any;
  newValue: any;
  fieldType: 'text' | 'number' | 'date' | 'boolean' | 'object' | 'array';
  phi_removed?: boolean;
}

export interface AIAssistance {
  model_used: string;
  prompt_summary: string;
  confidence_score?: number;
  generated_content?: string;
  human_review_required: boolean;
}

export interface ComplianceCheck {
  hipaa_compliant: boolean;
  phi_detected: string[];
  phi_removed: string[];
  audit_trail_complete: boolean;
  approval_required: boolean;
}

export interface MemoryQuery {
  userId?: string;
  entityType?: string;
  entityId?: string;
  action?: string;
  dateFrom?: Date;
  dateTo?: Date;
  limit?: number;
}

export interface MemoryStats {
  total_edits: number;
  edits_today: number;
  edits_this_week: number;
  top_editors: { userId: string; count: number; userRole: string }[];
  most_edited_entities: { entityType: string; entityId: string; count: number }[];
  ai_assistance_usage: number;
  compliance_violations: number;
}

class MemoryService {
  private storageKey = 'urpa_edit_memories';
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private getStoredMemories(): EditMemory[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (!stored) return [];
      
      const parsed = JSON.parse(stored);
      return parsed.map((memory: any) => ({
        ...memory,
        timestamp: new Date(memory.timestamp),
      }));
    } catch (error) {
      console.error('Error reading memories from localStorage:', error);
      return [];
    }
  }

  private saveMemories(memories: EditMemory[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(memories));
    } catch (error) {
      console.error('Error saving memories to localStorage:', error);
    }
  }

  async recordEdit(memory: Omit<EditMemory, 'id' | 'timestamp' | 'session_id'>): Promise<string> {
    try {
      const editMemory: EditMemory = {
        ...memory,
        id: `memory_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        session_id: this.sessionId,
      };

      const existingMemories = this.getStoredMemories();
      existingMemories.unshift(editMemory);
      
      // Keep only last 1000 memories to prevent localStorage overflow
      if (existingMemories.length > 1000) {
        existingMemories.splice(1000);
      }
      
      this.saveMemories(existingMemories);

      console.log('Edit memory recorded:', editMemory.id);
      return editMemory.id!;
    } catch (error) {
      console.error('Error recording edit memory:', error);
      throw error;
    }
  }

  async getEditHistory(queryParams: MemoryQuery): Promise<EditMemory[]> {
    try {
      let memories = this.getStoredMemories();

      // Apply filters
      if (queryParams.userId) {
        memories = memories.filter(m => m.userId === queryParams.userId);
      }
      if (queryParams.entityType) {
        memories = memories.filter(m => m.entityType === queryParams.entityType);
      }
      if (queryParams.entityId) {
        memories = memories.filter(m => m.entityId === queryParams.entityId);
      }
      if (queryParams.action) {
        memories = memories.filter(m => m.action === queryParams.action);
      }
      if (queryParams.dateFrom) {
        memories = memories.filter(m => m.timestamp >= queryParams.dateFrom!);
      }
      if (queryParams.dateTo) {
        memories = memories.filter(m => m.timestamp <= queryParams.dateTo!);
      }

      // Sort by timestamp (newest first)
      memories.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

      // Apply limit
      if (queryParams.limit) {
        memories = memories.slice(0, queryParams.limit);
      }

      return memories;
    } catch (error) {
      console.error('Error fetching edit history:', error);
      throw error;
    }
  }

  async getMemoryStats(userId?: string): Promise<MemoryStats> {
    try {
      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

      let memories = this.getStoredMemories();
      
      if (userId) {
        memories = memories.filter(m => m.userId === userId);
      }

      // Calculate stats
      const total_edits = memories.length;
      const edits_today = memories.filter(m => m.timestamp >= todayStart).length;
      const edits_this_week = memories.filter(m => m.timestamp >= weekStart).length;

      // Top editors
      const editorCounts = memories.reduce((acc, m) => {
        const key = `${m.userId}-${m.userRole}`;
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const top_editors = Object.entries(editorCounts)
        .map(([key, count]) => {
          const [userId, userRole] = key.split('-');
          return { userId, count, userRole };
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Most edited entities
      const entityCounts = memories.reduce((acc, m) => {
        const key = `${m.entityType}-${m.entityId}`;
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const most_edited_entities = Object.entries(entityCounts)
        .map(([key, count]) => {
          const [entityType, entityId] = key.split('-');
          return { entityType, entityId, count };
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

      const ai_assistance_usage = memories.filter(m => m.ai_assistance).length;
      const compliance_violations = memories.filter(m => 
        m.compliance_check && !m.compliance_check.hipaa_compliant
      ).length;

      return {
        total_edits,
        edits_today,
        edits_this_week,
        top_editors,
        most_edited_entities,
        ai_assistance_usage,
        compliance_violations,
      };
    } catch (error) {
      console.error('Error calculating memory stats:', error);
      throw error;
    }
  }

  async searchMemories(searchTerm: string, entityType?: string): Promise<EditMemory[]> {
    try {
      const queryParams: MemoryQuery = { limit: 100 };
      if (entityType) {
        queryParams.entityType = entityType;
      }

      const memories = await this.getEditHistory(queryParams);
      
      return memories.filter(memory => 
        JSON.stringify(memory).toLowerCase().includes(searchTerm.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching memories:', error);
      throw error;
    }
  }

  async getEntityTimeline(entityType: string, entityId: string): Promise<EditMemory[]> {
    return this.getEditHistory({
      entityType,
      entityId,
      limit: 100,
    });
  }

  // Helper method to create field changes
  createFieldChanges(oldObject: any, newObject: any): FieldChange[] {
    const changes: FieldChange[] = [];
    
    const allKeys = new Set([
      ...Object.keys(oldObject || {}),
      ...Object.keys(newObject || {}),
    ]);

    allKeys.forEach(key => {
      const oldValue = oldObject?.[key];
      const newValue = newObject?.[key];
      
      if (JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
        changes.push({
          field: key,
          oldValue,
          newValue,
          fieldType: this.getFieldType(newValue),
          phi_removed: this.containsPHI(key, oldValue) || this.containsPHI(key, newValue),
        });
      }
    });

    return changes;
  }

  private getFieldType(value: any): 'text' | 'number' | 'date' | 'boolean' | 'object' | 'array' {
    if (typeof value === 'string') return 'text';
    if (typeof value === 'number') return 'number';
    if (typeof value === 'boolean') return 'boolean';
    if (value instanceof Date) return 'date';
    if (Array.isArray(value)) return 'array';
    if (typeof value === 'object') return 'object';
    return 'text';
  }

  private containsPHI(fieldName: string, value: any): boolean {
    const phiFields = [
      'patient_name', 'ssn', 'mrn', 'phone', 'email', 'address',
      'date_of_birth', 'patient_id', 'insurance_id'
    ];
    
    return phiFields.some(field => 
      fieldName.toLowerCase().includes(field.toLowerCase())
    );
  }

  // Method to export memories for compliance reporting
  async exportMemories(queryParams: MemoryQuery): Promise<string> {
    const memories = await this.getEditHistory(queryParams);
    return JSON.stringify(memories, null, 2);
  }

  // Method to get current session ID
  getCurrentSessionId(): string {
    return this.sessionId;
  }

  // Method to clear all memories (admin only)
  async clearAllMemories(): Promise<void> {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(this.storageKey);
  }

  // Method to import memories (for migration or backup restore)
  async importMemories(memoriesJson: string): Promise<number> {
    try {
      const importedMemories = JSON.parse(memoriesJson);
      const existingMemories = this.getStoredMemories();
      
      // Merge and deduplicate
      const allMemories = [...existingMemories];
      let importCount = 0;
      
      importedMemories.forEach((memory: any) => {
        if (!allMemories.find(m => m.id === memory.id)) {
          allMemories.push({
            ...memory,
            timestamp: new Date(memory.timestamp),
          });
          importCount++;
        }
      });
      
      this.saveMemories(allMemories);
      return importCount;
    } catch (error) {
      console.error('Error importing memories:', error);
      throw error;
    }
  }
}

export const memoryService = new MemoryService();
export default memoryService;
