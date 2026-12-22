import { db } from '@/lib/firebase';
import { collection, addDoc, writeBatch, doc } from 'firebase/firestore';
import { generateHospitalYearData } from './hospitalYearData';

export interface HospitalYearUploadOptions {
  year?: number;
  clearExisting?: boolean;
  batchSize?: number;
}

export const uploadHospitalYearData = async (
  options: HospitalYearUploadOptions = {}
): Promise<{ success: boolean; message: string; counts?: Record<string, number> }> => {
  const { year = 2024, clearExisting = false, batchSize = 100 } = options;
  
  // Check if Firebase is available (demo mode check)
  if (!db) {
    console.log('Firebase not available - running in demo mode');
    return {
      success: false,
      message: 'Firebase not configured - running in demo mode. Data upload skipped.',
      counts: {
        patients: 0,
        tasks: 0,
        p2pLogs: 0,
        paNotes: 0,
        clinicalCriteria: 0
      }
    };
  }
  
  try {
    console.log(`Starting hospital year data upload for ${year}...`);
    
    // Generate the data
    const hospitalData = generateHospitalYearData(year);
    
    const {
      patients,
      tasks,
      p2pLogs,
      paNotes,
      clinicalCriteria,
      summary
    } = hospitalData;

    console.log('Generated data summary:', summary);

    // Helper function to remove undefined values from objects
    const removeUndefinedValues = (obj: unknown): unknown => {
      if (obj === null || obj === undefined) return obj;
      if (obj instanceof Date) return obj;
      if (Array.isArray(obj)) return obj.map(removeUndefinedValues);
      if (typeof obj === 'object') {
        const cleaned: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
          if (value !== undefined) {
            cleaned[key] = removeUndefinedValues(value);
          }
        }
        return cleaned;
      }
      return obj;
    };

    // Upload data in batches
    const uploadBatch = async (
      collectionName: string,
      items: unknown[],
      batchSize: number
    ): Promise<number> => {
      if (!db) {
        console.log(`Skipping upload of ${items.length} items to ${collectionName} - Firebase not available`);
        return 0;
      }
      
      let uploadedCount = 0;
      
      for (let i = 0; i < items.length; i += batchSize) {
        const batch = writeBatch(db);
        const batchItems = items.slice(i, i + batchSize);
        
        for (const item of batchItems) {
          const docRef = doc(collection(db, collectionName));
          // Remove undefined values from the object
          const cleanedItem = removeUndefinedValues(item);
          batch.set(docRef, cleanedItem);
        }
        
        await batch.commit();
        uploadedCount += batchItems.length;
        
        console.log(`Uploaded ${uploadedCount}/${items.length} ${collectionName}`);
      }
      
      return uploadedCount;
    };

    // Clear existing data if requested
    if (clearExisting) {
      console.log('Clearing existing data would require implementation...');
      // Note: Firestore batch delete is complex - would need to query first
    }

    // Upload all data types
    const patientsUploaded = await uploadBatch('patients', patients, batchSize);
    const tasksUploaded = await uploadBatch('tasks', tasks, batchSize);
    const p2pLogsUploaded = await uploadBatch('p2pLogs', p2pLogs, batchSize);
    const paNotesUploaded = await uploadBatch('paNotes', paNotes, batchSize);
    const clinicalCriteriaUploaded = await uploadBatch('clinicalCriteria', clinicalCriteria, batchSize);

    // Upload summary statistics
    await addDoc(collection(db, 'hospitalMetrics'), {
      year,
      generatedAt: new Date(),
      ...summary
    });

    const totalUploaded = patientsUploaded + tasksUploaded + p2pLogsUploaded + paNotesUploaded + clinicalCriteriaUploaded;

    console.log(`Successfully uploaded ${totalUploaded} documents to Firebase`);

    return {
      success: true,
      message: `Successfully uploaded ${year} hospital data! Generated ${totalUploaded} documents with key metrics: ${(summary.metrics.observationRate * 100).toFixed(1)}% observation rate, ${(summary.metrics.denialRate * 100).toFixed(1)}% denial rate, ${(summary.metrics.p2pSuccessRate * 100).toFixed(1)}% P2P success rate, ${summary.metrics.caseMixIndex.toFixed(2)} CMI.`,
      counts: {
        patients: patientsUploaded,
        tasks: tasksUploaded,
        p2pLogs: p2pLogsUploaded,
        paNotes: paNotesUploaded,
        clinicalCriteria: clinicalCriteriaUploaded,
        total: totalUploaded
      }
    };
  } catch (error) {
    console.error('Error uploading hospital year data:', error);
    return {
      success: false,
      message: `Failed to upload hospital year data: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
};

// Quick upload function for 2024 data
export const uploadHospital2024Data = () => uploadHospitalYearData({ year: 2024 });

// Upload function for custom year with clearing
export const uploadHospitalDataWithClear = (year: number) => 
  uploadHospitalYearData({ year, clearExisting: true });
