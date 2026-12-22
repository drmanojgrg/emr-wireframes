// Initialize Firestore with Epic Colonialism article
// Run this script with: node initialize-firestore.js

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, doc, setDoc } from 'firebase/firestore';

// Firebase config (replace with your actual config)
const firebaseConfig = {
  // Add your Firebase config here
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com", 
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const epicColonialismPost = {
  id: 'epic-healthcare-colonialism',
  title: 'Epic Healthcare Colonialism: How One Company Is Enslaving American Healthcare',
  slug: 'epic-healthcare-colonialism',
  author: 'UR-PA Investigation Team',
  publishDate: '2024-03-15',
  lastModified: new Date().toISOString(),
  category: 'Healthcare Investigation',
  tags: ['Epic Systems', 'Healthcare IT', 'Market Monopoly', 'Healthcare Reform'],
  featured: true,
  summary: 'An in-depth investigation into Epic Systems\' monopolistic practices and their devastating impact on American healthcare.',
  readTime: '12 min read',
  content: {
    sections: [
      {
        type: 'header',
        content: 'Epic Healthcare Colonialism: How One Company Is Enslaving American Healthcare'
      },
      {
        type: 'intro',
        content: 'In the shadowy corridors of American healthcare, one company has quietly orchestrated the largest technological colonization in medical history. Epic Systems Corporation, led by billionaire CEO Judy Faulkner, has transformed from a small Wisconsin software company into a digital overlord that controls the medical records of over 305 million Americans—nearly the entire U.S. population.'
      },
      {
        type: 'tesla-analogy',
        title: 'The Tesla Analogy: When Innovation Becomes Exploitation',
        content: 'Imagine if Tesla didn\'t just sell you a car, but controlled every aspect of your driving experience forever. You couldn\'t take your Tesla to an independent mechanic—only Tesla-certified technicians could touch it. You couldn\'t modify it, couldn\'t add third-party accessories, and if you wanted to switch to a different car brand, Tesla would make it nearly impossible to transfer your driving history, preferences, and data...'
      },
      {
        type: 'revenue-strategy',
        title: 'Epic\'s 4-Phase Revenue Strategy: Digital Colonialism in Action',
        phases: [
          {
            phase: 'Phase 1: The Trojan Horse',
            description: 'Penetrate the market with competitive pricing and promises of "integration"',
            tactics: ['Below-market initial contracts', 'Promise of seamless integration', 'Heavy marketing to hospital executives']
          },
          {
            phase: 'Phase 2: The Lock-In',
            description: 'Make switching economically impossible through technical and financial barriers',
            tactics: ['Proprietary data formats', 'Complex integration requirements', 'Expensive customization that becomes "essential"']
          },
          {
            phase: 'Phase 3: The Squeeze',
            description: 'Gradually increase prices and reduce service quality once switching is impossible',
            tactics: ['Annual price increases above inflation', 'Reduced support quality', 'Mandatory "upgrades" with additional costs']
          },
          {
            phase: 'Phase 4: Total Control',
            description: 'Dictate terms entirely, knowing customers have no realistic alternatives',
            tactics: ['Arbitrary price increases', 'Forced adoption of new modules', 'Complete vendor dependence']
          }
        ]
      }
    ]
  },
  metadata: {
    views: 0,
    likes: 0,
    shares: 0,
    comments: 0
  },
  seo: {
    metaDescription: 'Exposing Epic Systems\' monopolistic stranglehold on American healthcare technology and its devastating impact on patient care and healthcare costs.',
    keywords: ['Epic Systems', 'Healthcare monopoly', 'EHR', 'Healthcare IT', 'Medical records', 'Healthcare reform'],
    canonicalUrl: '/epic-colonialism'
  }
};

async function initializeFirestore() {
  try {
    // Add the Epic Colonialism post
    const docRef = doc(db, 'posts', 'epic-healthcare-colonialism');
    await setDoc(docRef, epicColonialismPost);
    
    console.log('✅ Epic Colonialism article added to Firestore');
    
    // Add a few more sample posts for the blog
    const samplePosts = [
      {
        id: 'ur-pa-revolution',
        title: 'The UR-PA Revolution: Transforming Healthcare Utilization Review',
        slug: 'ur-pa-revolution',
        author: 'Dr. Sarah Johnson',
        publishDate: '2024-03-10',
        category: 'Healthcare Innovation',
        featured: false,
        summary: 'How modern UR-PA systems are revolutionizing patient care and reducing healthcare costs.',
        readTime: '8 min read'
      },
      {
        id: 'medicare-ipo-crisis',
        title: 'Medicare IPO Crisis: When Patients Become Profit Centers',
        slug: 'medicare-ipo-crisis', 
        author: 'Healthcare Analysis Team',
        publishDate: '2024-03-05',
        category: 'Policy Analysis',
        featured: false,
        summary: 'An analysis of how Medicare\'s Inpatient-Only procedures are driving up costs.',
        readTime: '10 min read'
      }
    ];
    
    for (const post of samplePosts) {
      const sampleDocRef = doc(db, 'posts', post.id);
      await setDoc(sampleDocRef, post);
    }
    
    console.log('✅ Sample blog posts added to Firestore');
    console.log('🎉 Firestore initialization complete!');
    
  } catch (error) {
    console.error('❌ Error initializing Firestore:', error);
  }
}

// Run the initialization
initializeFirestore();