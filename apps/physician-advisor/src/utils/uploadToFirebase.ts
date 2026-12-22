import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { realLifeCases } from './realLifeCases';

export const uploadRealLifeCasesToFirebase = async () => {
  // Check if Firebase is available (demo mode check)
  if (!db) {
    console.log('Firebase not available - running in demo mode');
    return {
      success: false,
      message: 'Firebase not configured - running in demo mode. Data upload skipped.'
    };
  }

  try {
    console.log('Starting to upload real-life cases to Firebase...');
    
    for (const caseData of realLifeCases) {
      const { patient, task, clinicalCriteria } = caseData;
      
      // Upload Patient
      const patientRef = doc(db, 'patients', patient.fin);
      await setDoc(patientRef, {
        ...patient,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      // Upload Task
      const taskRef = doc(db, 'tasks', task.id);
      await setDoc(taskRef, {
        ...task,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      // Upload Clinical Criteria
      const criteriaRef = doc(db, 'clinicalCriteria', `${patient.fin}-${task.id}`);
      await setDoc(criteriaRef, {
        ...clinicalCriteria,
        patientFin: patient.fin,
        taskId: task.id,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      console.log(`✅ Uploaded case for ${patient.firstName} ${patient.lastName} (${patient.fin})`);
    }
    
    console.log('🎉 All real-life cases uploaded successfully!');
    return { success: true, message: 'All cases uploaded successfully' };
    
  } catch (error) {
    console.error('❌ Error uploading cases:', error);
    return { success: false, message: 'Error uploading cases', error };
  }
};

export const uploadPhysicianAssignments = async () => {
  // Check if Firebase is available (demo mode check)
  if (!db) {
    console.log('Firebase not available - running in demo mode');
    return {
      success: false,
      message: 'Firebase not configured - running in demo mode. Data upload skipped.'
    };
  }

  try {
    console.log('Creating physician task assignments...');
    
    const physicianAssignments = {
      'yayra-musabek': ['CASE-001', 'CASE-002', 'CASE-005'],
      'pooja-verma': ['CASE-003', 'CASE-004', 'CASE-001'],
      'ahmad-muammar': ['CASE-002', 'CASE-005', 'CASE-003'],
      'manoj-gurung': ['CASE-004', 'CASE-001', 'CASE-002']
    };
    
    for (const [physicianId, taskIds] of Object.entries(physicianAssignments)) {
      const assignmentRef = doc(db, 'physicianAssignments', physicianId);
      await setDoc(assignmentRef, {
        physicianId,
        assignedTasks: taskIds,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      console.log(`✅ Created assignments for physician ${physicianId}`);
    }
    
    console.log('🎉 Physician assignments created successfully!');
    return { success: true, message: 'Physician assignments created successfully' };
    
  } catch (error) {
    console.error('❌ Error creating physician assignments:', error);
    return { success: false, message: 'Error creating assignments', error };
  }
};

export const uploadAllDataToFirebase = async () => {
  console.log('🚀 Starting Firebase data upload...');
  
  const casesResult = await uploadRealLifeCasesToFirebase();
  if (!casesResult.success) {
    return casesResult;
  }
  
  const assignmentsResult = await uploadPhysicianAssignments();
  if (!assignmentsResult.success) {
    return assignmentsResult;
  }
  
  console.log('✅ All data uploaded to Firebase successfully!');
  return { success: true, message: 'All data uploaded successfully' };
};
