import { Metadata } from 'next';
import BlogPostClient from './BlogPostClient';
import { db } from '../../../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface Props {
  params: Promise<{ id: string }>;
}

// Generate dynamic metadata for each blog post with actual post data
export async function generateMetadata({ params }: Props): Promise<Metadata> {

  const resolvedParams = await params; // Await params in Next.js 15+
  
  try {
    // Fetch the actual blog post data from Firebase
    const docRef = doc(db, 'blogPosts', resolvedParams.id);
    const docSnap = await getDoc(docRef);

      return {
  
      };
    }
  } catch (error) {
    console.error('Error fetching post metadata:', error);
  }
  
  // Fallback metadata if post not found or error occurs
  return {

  };
}

// Server component that renders the client component
export default function BlogPostPage({ params }: Props) {
  return <BlogPostClient />;
}