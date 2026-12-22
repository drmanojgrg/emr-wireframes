'use client'

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { ArrowLeft, Calendar, User, Tag, Edit, Share2, Check, X, Link as LinkIcon } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  heroImage?: string;
  author: {
    name: string;
    email: string;
    uid: string;
  };
  createdAt: any;
  updatedAt: any;
  slug: string;
}

const BlogPostClient = () => {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement>(null);

  const isAdmin = user?.email === 'drmanojgrg@gmail.com';
  const postId = params?.id as string;

  useEffect(() => {
    if (postId) {
      fetchPost();
    }
  }, [postId]);

  // Update meta tags dynamically when post loads for enhanced browser experience
  useEffect(() => {
    if (post && typeof window !== 'undefined') {
      const cleanDescription = post.excerpt || 
        post.content.replace(/<[^>]*>/g, '').substring(0, 160) + '...';
      
      // Update document title
      document.title = `${post.title} - Samadhi Generator Blog`;
      
      // Force refresh meta tags for social crawlers that support dynamic updates
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', cleanDescription);
      }
      
      // Update Open Graph meta tags
      const updateMetaTag = (property: string, content: string) => {
        let meta = document.querySelector(`meta[property="${property}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('property', property);
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
      };
      
      updateMetaTag('og:title', post.title);
      updateMetaTag('og:description', cleanDescription);
      updateMetaTag('og:type', 'article');
      updateMetaTag('og:url', window.location.href);
      
      if (post.heroImage) {
        updateMetaTag('og:image', post.heroImage);
        updateMetaTag('og:image:alt', post.title);
        updateMetaTag('og:image:width', '1200');
        updateMetaTag('og:image:height', '630');
      }
      
      if (post.tags.length > 0) {
        updateMetaTag('article:tag', post.tags.join(','));
        updateMetaTag('article:section', post.tags[0]);
      }
      
      updateMetaTag('article:author', post.author.name);
      
      if (post.createdAt) {
        try {
          const date = post.createdAt.toDate ? post.createdAt.toDate() : new Date(post.createdAt);
          updateMetaTag('article:published_time', date.toISOString());
        } catch (error) {
        }
      }
      
      // Update Twitter Card meta tags
      const updateTwitterTag = (name: string, content: string) => {
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('name', name);
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
      };
      
      updateTwitterTag('twitter:title', post.title);
      updateTwitterTag('twitter:description', cleanDescription);
      
      if (post.heroImage) {
        updateTwitterTag('twitter:image', post.heroImage);
      }
      
      // Add structured data (JSON-LD)
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": cleanDescription,
        "image": post.heroImage || `${window.location.origin}/manOne.jpg`,
        "author": {
          "@type": "Person",
          "name": post.author.name
        },
        "publisher": {
          "@type": "Organization",
          "name": "Samadhi Generator",
          "logo": {
            "@type": "ImageObject",
            "url": `${window.location.origin}/manOne.jpg`
          }
        },
        "url": window.location.href,
        "datePublished": post.createdAt?.toDate?.()?.toISOString() || '',
        "dateModified": post.updatedAt?.toDate?.()?.toISOString() || '',
        "keywords": post.tags.join(', '),
        "articleSection": post.tags[0] || 'Blog',
        "wordCount": post.content.replace(/<[^>]*>/g, '').split(/\s+/).length,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": window.location.href
        }
      };
      
      // Remove existing structured data script if it exists
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript.remove();
      }
      
      // Add new structured data script
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [post]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const docRef = doc(db, 'blogPosts', postId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const postData = { id: docSnap.id, ...docSnap.data() } as BlogPost;
        
        // Check if user can view this post
        if (!postData.published && !isAdmin) {
          setNotFound(true);
        } else {
          setPost(postData);
        }
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      // Use a consistent format that works the same on server and client
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC' // Ensures consistent formatting across server/client
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const handleShareLink = async () => {
    try {
      const currentUrl = window.location.href;
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      
      // Reset the copied state after 2 seconds
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-blue-600">Loading post...</div>
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center text-gray-900">
          <h1 className="text-2xl mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-4">The post you're looking for doesn't exist or isn't published.</p>
          <button 
            onClick={() => router.push('/blog')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.push('/blog')}
            className="flex items-center gap-2 text-white/90 hover:text-white"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </button>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleShareLink}
              className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
                copied 
                  ? 'bg-green-600 text-white' 
                  : 'bg-white/20 hover:bg-white/30 text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check size={16} />
                  Link Copied!
                </>
              ) : (
                <>
                  <Share2 size={16} />
                  Share Link
                </>
              )}
            </button>
            
            {isAdmin && (
              <button
                onClick={() => router.push(`/blog/edit/${post.id}`)}
                className="flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded"
              >
                <Edit size={16} />
                Edit Post
              </button>
            )}
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto p-6">
        {/* Post Header */}
        <header className="mb-8">
          {!post.published && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-2 rounded mb-4">
              This is a draft post - only visible to admin
            </div>
          )}
          
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {post.heroImage && (
            <img 
              src={post.heroImage} 
              alt={post.title}
              className="w-full h-80 object-cover rounded-lg mb-6 shadow-lg"
            />
          )}
          
          <div className="flex items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>

          {post.excerpt && (
            <p className="text-base text-gray-700 mb-6 leading-relaxed italic">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  <Tag size={12} />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Post Content */}
        <div className="max-w-none prose prose-lg w-full overflow-x-auto">
          <div 
            className="text-gray-800 leading-relaxed jodit-content w-full"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Written by {post.author.name} on {formatDate(post.createdAt)}
            </p>
            <button
              onClick={() => router.push('/blog')}
              className="text-blue-600 hover:text-blue-700"
            >
              ← Back to all posts
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
};

export default BlogPostClient;