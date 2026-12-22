import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { sampleData } from './sampleData';

export const uploadSampleDataToFirebase = async () => {
  // Check if Firebase is available (demo mode check)
  if (!db) {
    console.log('Firebase not available - running in demo mode');
    return {
      success: false,
      message: 'Firebase not configured - running in demo mode. Data upload skipped.',
      counts: {
        patients: 0,
        tasks: 0,
        clinicalCriteria: 0,
        p2pLogs: 0,
        paNotes: 0
      }
    };
  }

  try {
    console.log('🚀 Starting to upload sample data to Firebase...');
    
    // Upload Patients
    console.log('📋 Uploading patients...');
    for (const patient of sampleData.patients) {
      const patientRef = doc(db, 'patients', patient.fin);
      await setDoc(patientRef, {
        ...patient,
        dateOfBirth: patient.dateOfBirth,
        admissionDate: patient.admissionDate,
        dischargeDate: patient.dischargeDate || null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      console.log(`✅ Patient: ${patient.firstName} ${patient.lastName} (${patient.fin})`);
    }
    
    // Upload Tasks
    console.log('📝 Uploading tasks...');
    for (const task of sampleData.tasks) {
      const taskRef = doc(db, 'tasks', task.id);
      await setDoc(taskRef, {
        ...task,
        assignedDate: task.assignedDate,
        completedDate: task.completedDate || null,
        dueDate: task.dueDate || null,
        followUpDate: task.followUpDate || null,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt
      });
      console.log(`✅ Task: ${task.title} (${task.id})`);
    }
    
    // Upload Clinical Criteria
    console.log('🔬 Uploading clinical criteria...');
    for (let i = 0; i < sampleData.clinicalCriteria.length; i++) {
      const criteria = sampleData.clinicalCriteria[i];
      const task = sampleData.tasks[i];
      const patient = sampleData.patients[i];
      
      if (task && patient) {
        const criteriaRef = doc(db, 'clinical_criteria', `${patient.fin}-${task.id}`);
        await setDoc(criteriaRef, {
          ...criteria,
          patientFin: patient.fin,
          taskId: task.id,
          lastReviewDate: criteria.lastReviewDate,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        console.log(`✅ Clinical Criteria: ${criteria.diagnosis} for ${patient.firstName} ${patient.lastName}`);
      }
    }
    
    // Upload P2P Activity Logs
    console.log('🤝 Uploading P2P activity logs...');
    for (const p2pLog of sampleData.p2pActivityLogs) {
      const p2pRef = doc(db, 'p2p_logs', p2pLog.id);
      await setDoc(p2pRef, {
        ...p2pLog,
        p2pRequestedDate: p2pLog.p2pRequestedDate,
        outcomeTimestamp: p2pLog.outcomeTimestamp,
        createdAt: p2pLog.createdAt,
        updatedAt: p2pLog.updatedAt
      });
      console.log(`✅ P2P Log: ${p2pLog.caseId} - ${p2pLog.patientName}`);
    }
    
    // Upload PA Notes
    console.log('📄 Uploading PA notes...');
    for (const paNote of sampleData.paNotes) {
      const noteRef = doc(db, 'pa_notes', paNote.id);
      await setDoc(noteRef, {
        ...paNote,
        createdAt: paNote.createdAt,
        updatedAt: paNote.updatedAt
      });
      console.log(`✅ PA Note: ${paNote.physicianName} - ${paNote.noteType}`);
    }
    
    // Create some sample users (physicians)
    console.log('👨‍⚕️ Creating sample physicians...');
    const physicians = [
      {
        uid: 'manoj-gurung-md',
        email: 'manoj.gurung@kenthospital.org',
        displayName: 'Dr. Manoj Gurung',
        role: 'PA',
        department: 'Physician Advisor',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        uid: 'yayra-musabek-md',
        email: 'yayra.musabek@kenthospital.org',
        displayName: 'Dr. Yayra Musabek',
        role: 'PA',
        department: 'Physician Advisor',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        uid: 'ur-nurse-001',
        email: 'ur.nurse1@kenthospital.org',
        displayName: 'UR Nurse Smith',
        role: 'UR',
        department: 'Utilization Review',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    for (const physician of physicians) {
      const userRef = doc(db, 'users', physician.uid);
      await setDoc(userRef, {
        ...physician,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      console.log(`✅ User: ${physician.displayName} (${physician.role})`);
    }
    
    console.log('🎉 All sample data uploaded successfully!');
    console.log(`
📊 Data Summary:
• ${sampleData.patients.length} Patients
• ${sampleData.tasks.length} Tasks
• ${sampleData.clinicalCriteria.length} Clinical Criteria
• ${sampleData.p2pActivityLogs.length} P2P Activity Logs
• ${sampleData.paNotes.length} PA Notes
• ${physicians.length} Users
    `);
    
    return { 
      success: true, 
      message: 'All sample data uploaded successfully',
      counts: {
        patients: sampleData.patients.length,
        tasks: sampleData.tasks.length,
        clinicalCriteria: sampleData.clinicalCriteria.length,
        p2pActivityLogs: sampleData.p2pActivityLogs.length,
        paNotes: sampleData.paNotes.length,
        users: physicians.length
      }
    };
    
  } catch (error) {
    console.error('❌ Error uploading sample data:', error);
    return { 
      success: false, 
      message: 'Error uploading sample data', 
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Function to clear all data (use with caution)
export const clearAllFirebaseData = async () => {
  try {
    console.log('🧹 This would clear all Firebase data...');
    console.log('⚠️  This function is not implemented for safety reasons.');
    console.log('⚠️  Please use Firebase Console to clear data if needed.');
    
    return { 
      success: false, 
      message: 'Clear function not implemented for safety. Use Firebase Console.' 
    };
    
  } catch (error) {
    console.error('❌ Error clearing data:', error);
    return { 
      success: false, 
      message: 'Error clearing data', 
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};
