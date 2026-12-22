import { Metadata } from 'next';
import BlogPostClient from './BlogPostClient';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface Props {
  params: Promise<{ id: string }>;
}

// Generate dynamic metadata for each blog post with actual post data
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const baseUrl = 'https://samadhi-generator.vercel.app';
  const resolvedParams = await params; // Await params in Next.js 15+
  
  try {
    // Fetch the actual blog post data from Firebase
    const docRef = doc(db, 'blogPosts', resolvedParams.id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const post = docSnap.data();

      const description = post.excerpt || post.content?.replace(/<[^>]*>/g, '').substring(0, 160) + '...' || 'Explore consciousness, meditation, and inner transformation.';
      const heroImage = post.heroImage || `${baseUrl}/manOne.jpg`;

      
      return {
    
        openGraph: {
          title: title,
          description: description,
          type: 'article',
          url: `${baseUrl}/blog/${resolvedParams.id}`,
          images: [
            {
              url: heroImage,
              width: 1200,
              height: 630,
              alt: title,
            }
          ],

          locale: 'en_US',
        },
        metadataBase: new URL(baseUrl),
        twitter: {
          card: 'summary_large_image',
          title: title,
          description: description,
          images: [heroImage],
 
        },
        alternates: {
          canonical: `${baseUrl}/blog/${resolvedParams.id}`,
        },
      };
    }
  } catch (error) {
    console.error('Error fetching post metadata:', error);
  }
  

}

// Server component that renders the client component
export default function BlogPostPage({ params }: Props) {
  return <BlogPostClient />;
}