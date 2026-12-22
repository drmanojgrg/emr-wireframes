// Simple test to check if mock data is working
import { generateRealisticTasks } from '../utils/clinicalMockData';

console.log('Testing realistic task generation...');

try {
  const tasks = generateRealisticTasks('manoj-gurung');
  console.log(`Generated ${tasks.length} tasks`);
  console.log('First task:', tasks[0]);
} catch (error) {
  console.error('Error generating tasks:', error);
}
