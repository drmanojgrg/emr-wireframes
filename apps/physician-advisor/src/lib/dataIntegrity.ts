// Utility to prevent duplicate patient and task creation
// Place in src/lib/dataIntegrity.ts
import { Patient, Task } from '../types/Patient';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';

// Check for existing patient by FIN or MRN
export async function isDuplicatePatient(fin: string, mrn: string): Promise<boolean> {
  const db = getFirestore();
  const q = query(collection(db, 'patients'), where('fin', '==', fin));
  const q2 = query(collection(db, 'patients'), where('mrn', '==', mrn));
  const [finSnap, mrnSnap] = await Promise.all([getDocs(q), getDocs(q2)]);
  return !finSnap.empty || !mrnSnap.empty;
}

// Check for duplicate task for a patient (by type and status)
export async function isDuplicateTask(patientFin: string, type: string, status: string): Promise<boolean> {
  const db = getFirestore();
  const q = query(collection(db, 'tasks'), where('patientFin', '==', patientFin), where('type', '==', type), where('status', '==', status));
  const snap = await getDocs(q);
  return !snap.empty;
}

// Usage example (in your dataService):
// if (await isDuplicatePatient(patientData.fin, patientData.mrn)) throw new Error('Duplicate patient');
// if (await isDuplicateTask(taskData.patientFin, taskData.type, taskData.status)) throw new Error('Duplicate task');
