'use client';

import { useCallback } from 'react';
import { memoryService, EditMemory } from '@/services/memoryService';

interface UseMemoryTrackingProps {
  userId: string;
  userRole: 'UR' | 'PA' | 'Admin';
}

export function useMemoryTracking({ userId, userRole }: UseMemoryTrackingProps) {
  
  const trackEdit = useCallback(async (params: {
    action: 'create' | 'update' | 'delete' | 'review' | 'approve' | 'deny';
    entityType: 'patient' | 'case' | 'appeal' | 'task' | 'outcome' | 'p2p' | 'surgical_auth';
    entityId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
    ai_assistance?: {
      model_used: string;
      prompt_summary: string;
      confidence_score?: number;
      generated_content?: string;
      human_review_required: boolean;
    };
  }) => {
    try {
      // Create field changes
      const fieldChanges = memoryService.createFieldChanges(
        params.previousState, 
        params.newState
      );

      // Check for PHI compliance
      const compliance_check = {
        hipaa_compliant: true,
        phi_detected: [] as string[],
        phi_removed: [] as string[],
        audit_trail_complete: true,
        approval_required: false,
      };

      // Simple PHI detection (in production, use more sophisticated detection)
      const phiPatterns = [
        /\b\d{3}-\d{2}-\d{4}\b/, // SSN
        /\b\d{10}\b/, // Phone
        /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/, // Email
      ];

      const allText = JSON.stringify([params.newState, params.clinical_notes, params.reason]);
      phiPatterns.forEach((pattern, index) => {
        if (pattern.test(allText)) {
          compliance_check.hipaa_compliant = false;
          compliance_check.phi_detected.push(['SSN', 'Phone', 'Email'][index]);
        }
      });

      // Record the edit
      const memoryId = await memoryService.recordEdit({
        userId,
        userRole,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        fieldChanges,
        previousState: params.previousState,
        newState: params.newState,
        reason: params.reason,
        clinical_notes: params.clinical_notes,
        ai_assistance: params.ai_assistance,
        compliance_check,
        ip_address: typeof window !== 'undefined' ? window.location.hostname : undefined,
        user_agent: typeof window !== 'undefined' ? navigator.userAgent : undefined,
      });

      console.log('Memory tracked:', memoryId);
      return memoryId;
    } catch (error) {
      console.error('Error tracking memory:', error);
      throw error;
    }
  }, [userId, userRole]);

  const trackPatientEdit = useCallback((params: {
    action: 'create' | 'update' | 'delete' | 'review';
    patientId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
  }) => {
    return trackEdit({
      ...params,
      entityType: 'patient',
      entityId: params.patientId,
    });
  }, [trackEdit]);

  const trackCaseEdit = useCallback((params: {
    action: 'create' | 'update' | 'delete' | 'review' | 'approve' | 'deny';
    caseId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
  }) => {
    return trackEdit({
      ...params,
      entityType: 'case',
      entityId: params.caseId,
    });
  }, [trackEdit]);

  const trackAppealEdit = useCallback((params: {
    action: 'create' | 'update' | 'delete' | 'review' | 'approve' | 'deny';
    appealId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
    ai_assistance?: {
      model_used: string;
      prompt_summary: string;
      confidence_score?: number;
      generated_content?: string;
      human_review_required: boolean;
    };
  }) => {
    return trackEdit({
      ...params,
      entityType: 'appeal',
      entityId: params.appealId,
    });
  }, [trackEdit]);

  const trackTaskEdit = useCallback((params: {
    action: 'create' | 'update' | 'delete' | 'review';
    taskId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
  }) => {
    return trackEdit({
      ...params,
      entityType: 'task',
      entityId: params.taskId,
    });
  }, [trackEdit]);

  const trackOutcomeEdit = useCallback((params: {
    action: 'create' | 'update' | 'approve' | 'deny';
    outcomeId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
  }) => {
    return trackEdit({
      ...params,
      entityType: 'outcome',
      entityId: params.outcomeId,
    });
  }, [trackEdit]);

  const trackP2PEdit = useCallback((params: {
    action: 'create' | 'update' | 'delete';
    p2pId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
  }) => {
    return trackEdit({
      ...params,
      entityType: 'p2p',
      entityId: params.p2pId,
    });
  }, [trackEdit]);

  const trackSurgicalAuthEdit = useCallback((params: {
    action: 'create' | 'update' | 'review' | 'approve' | 'deny';
    authId: string;
    previousState?: any;
    newState?: any;
    reason?: string;
    clinical_notes?: string;
    ai_assistance?: {
      model_used: string;
      prompt_summary: string;
      confidence_score?: number;
      generated_content?: string;
      human_review_required: boolean;
    };
  }) => {
    return trackEdit({
      ...params,
      entityType: 'surgical_auth',
      entityId: params.authId,
    });
  }, [trackEdit]);

  return {
    trackEdit,
    trackPatientEdit,
    trackCaseEdit,
    trackAppealEdit,
    trackTaskEdit,
    trackOutcomeEdit,
    trackP2PEdit,
    trackSurgicalAuthEdit,
  };
}

export default useMemoryTracking;
