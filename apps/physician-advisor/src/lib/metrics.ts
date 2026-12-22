// Utility functions for aggregating patient metrics
// Place in src/lib/metrics.ts
import { Patient, Task, MetricBreakdown, LOS_Type } from '../types/Patient';

// Helper: Group by financial class and discharge diagnosis
function groupByClassAndDiagnosis(patients: Patient[]): Record<string, Patient[]> {
  const groups: Record<string, Patient[]> = {};
  patients.forEach((p) => {
    const key = `${p.financialClass}|${p.dischargeDiagnosis.drg}|${p.dischargeDiagnosis.cpt}|${p.dischargeDiagnosis.icd10}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(p);
  });
  return groups;
}

// Calculate metrics for a group of patients and their tasks
export function calculateMetrics(
  patients: Patient[],
  tasks: Task[]
): MetricBreakdown[] {
  const groups = groupByClassAndDiagnosis(patients);
  const results: MetricBreakdown[] = [];

  Object.entries(groups).forEach(([key, groupPatients]) => {
    const [financialClass, drg, cpt, icd10] = key.split('|');
    const groupTasks = tasks.filter(t => groupPatients.some(p => p.fin === t.patientFin));

    // LOS: average days for IP, OBS, OP
    const los = groupPatients.reduce((sum, p) => sum + (p.los?.days || 0), 0) / (groupPatients.length || 1);
    // OBS rate: # OBS admissions / total admissions
    const obsCount = groupPatients.filter(p => p.los?.type === 'OBS').length;
    const obsRate = obsCount / (groupPatients.length || 1);
    // OP in bed rate
    const opInBedCount = groupPatients.filter(p => p.los?.type === 'OP' && p.opInBed).length;
    const opInBedRate = opInBedCount / (groupPatients.length || 1);
    // OBS to IP conversion rate
    const obsToIpCount = groupPatients.filter(p => p.los?.type === 'OBS').filter(p => {
      // Find if patient has a task with status 'Completed' and type 'SecondaryReview' that resulted in IP
      return tasks.some(t => t.patientFin === p.fin && t.type === 'SecondaryReview' && t.status === 'Completed' && p.los?.type === 'IP');
    }).length;
    const obsToIpConversionRate = obsToIpCount / (obsCount || 1);
    // Denial rate
    const denialCount = groupTasks.filter(t => t.type === 'Denial').length;
    const denialRate = denialCount / (groupTasks.length || 1);
    // P2P completion rate
    const p2pCount = groupTasks.filter(t => t.type === 'P2P' && t.p2pCompleted).length;
    const p2pCompletionRate = p2pCount / (groupTasks.filter(t => t.type === 'P2P').length || 1);
    // Overturn rate
    const overturnCount = groupTasks.filter(t => t.overturn).length;
    const overturnRate = overturnCount / (denialCount || 1);

    results.push({
      financialClass,
      dischargeDiagnosis: { drg, cpt, icd10 },
      los,
      obsRate,
      opInBedRate,
      obsToIpConversionRate,
      denialRate,
      p2pCompletionRate,
      overturnRate,
    });
  });

  return results;
}
