// Debug script to check task generation
const { generateHospitalYearData } = require('./src/utils/hospitalYearData.ts');

const hospitalData = generateHospitalYearData(2024);

console.log('🏥 Hospital Data Summary:');
console.log('Patients:', hospitalData.patients.length);
console.log('Tasks:', hospitalData.tasks.length);
console.log('P2P Logs:', hospitalData.p2pLogs.length);
console.log('PA Notes:', hospitalData.paNotes.length);

console.log('\n📋 Task Breakdown by Type:');
const tasksByType = hospitalData.tasks.reduce((acc, task) => {
  acc[task.taskType] = (acc[task.taskType] || 0) + 1;
  return acc;
}, {});
console.log(tasksByType);

console.log('\n📈 Task Breakdown by Status:');
const tasksByStatus = hospitalData.tasks.reduce((acc, task) => {
  acc[task.status] = (acc[task.status] || 0) + 1;
  return acc;
}, {});
console.log(tasksByStatus);

console.log('\n🔍 Task Generation Rate:');
console.log('Tasks per patient:', (hospitalData.tasks.length / hospitalData.patients.length).toFixed(2));
console.log('Expected denial rate:', '12%');
console.log('Actual task generation rate:', ((hospitalData.tasks.length / hospitalData.patients.length) * 100).toFixed(2) + '%');
