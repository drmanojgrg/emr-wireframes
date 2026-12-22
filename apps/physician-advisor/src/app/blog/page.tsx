'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, where } from 'firebase/firestore';
import { Plus, Calendar, User, Tag, Eye, Edit, Share2, Check } from 'lucide-react';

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

const BlogIndex = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'published' | 'drafts'>('published');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Major tag categories for filtering - Updated for healthcare topics
  const majorTags = ['Utilization Review', 'Physician Advisor', 'Healthcare Policy', 'Clinical Workflows', 'Revenue Cycle', 'Case Management'];
  
  const isAdmin = user?.email === 'drmanojgrg@gmail.com';

  useEffect(() => {
    fetchPosts();
  }, [filter, selectedTag, isAdmin]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      let q;
      
      if (isAdmin) {
        // Admin can see all posts - temporarily fetch all and filter in memory
        q = query(
          collection(db, 'blogPosts'),
          orderBy('createdAt', 'desc')
        );
      } else {
        // Regular users only see published posts - temporarily fetch all and filter in memory
        q = query(
          collection(db, 'blogPosts'),
          orderBy('createdAt', 'desc')
        );
      }

      const querySnapshot = await getDocs(q);
      const allPosts: BlogPost[] = [];
      
      querySnapshot.forEach((doc) => {
        allPosts.push({ id: doc.id, ...doc.data() } as BlogPost);
      });

      // Filter posts in memory based on current filter, tag, and user permissions
      let filteredPosts = allPosts;
      
      if (isAdmin) {
        // Admin filtering by publication status
        if (filter === 'published') {
          filteredPosts = allPosts.filter(post => post.published === true);
        } else if (filter === 'drafts') {
          filteredPosts = allPosts.filter(post => post.published === false);
        }
        // 'all' filter shows everything (no additional filtering needed)
      } else {
        // Regular users only see published posts
        filteredPosts = allPosts.filter(post => post.published === true);
      }

      // Apply tag filtering
      if (selectedTag !== 'all') {
        filteredPosts = filteredPosts.filter(post => 
          post.tags && post.tags.some(tag => 
            tag.toLowerCase() === selectedTag.toLowerCase()
          )
        );
      }

      setPosts(filteredPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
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

  const handleShareLink = async (postId: string) => {
    try {
      const postUrl = `${window.location.origin}/blog/${postId}`;
      await navigator.clipboard.writeText(postUrl);
      setCopiedPostId(postId);
      
      // Reset the copied state after 2 seconds
      setTimeout(() => {
        setCopiedPostId(null);
      }, 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = `${window.location.origin}/blog/${postId}`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedPostId(postId);
      setTimeout(() => {
        setCopiedPostId(null);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Blog</h1>
            <p className="text-blue-100 mt-1">Insights on healthcare, physician advisory, and clinical workflows</p>
          </div>
          
          {isAdmin && (
            <button
              onClick={() => router.push('/blog/create')}
              className="flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors font-medium"
            >
              <Plus size={20} />
              Create New Post
            </button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Filter Tabs (Admin Only) */}
        {isAdmin && (
          <div className="flex gap-4 mb-6 border-b border-gray-300">
            {(['all', 'published', 'drafts'] as const).map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`pb-2 px-1 capitalize ${
                  filter === filterOption
                    ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {filterOption}
              </button>
            ))}
          </div>
        )}

        {/* Tag Filter Buttons */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Filter by Category</h3>
            {!loading && (
              <span className="text-sm text-gray-600">
                {posts.length} {posts.length === 1 ? 'post' : 'posts'} 
                {selectedTag !== 'all' && ` in "${selectedTag}"`}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedTag === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Categories
            </button>
            {majorTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedTag === tag
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-blue-600">Loading posts...</div>
          </div>
        ) : posts.length === 0 ? (
          /* Empty State */
          <div className="text-center py-12">
            <div className="text-gray-600 mb-4">
              {selectedTag !== 'all' 
                ? `No posts found for "${selectedTag}" category`
                : filter === 'drafts' 
                  ? 'No drafts yet' 
                  : 'No posts yet'
              }
            </div>
            {isAdmin && (
              <button
                onClick={() => router.push('/blog/create')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Create First Post
              </button>
            )}
          </div>
        ) : (
          /* Posts List with Preview Thumbnails */
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-blue-400 transition-colors shadow-sm hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row min-h-[100px]">
                  {/* Hero Image Preview - Full Container Height */}
                  {post.heroImage ? (
                    <div className="md:w-1/3 h-20 md:h-auto md:min-h-full">
                      <img 
                        src={post.heroImage} 
                        alt={post.title}
                        className="w-full h-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => router.push(`/blog/${post.id}`)}
                      />
                    </div>
                  ) : (
                    <div className="md:w-1/3 h-20 md:h-auto md:min-h-full bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                         onClick={() => router.push(`/blog/${post.id}`)}>
                      <div className="text-center text-gray-500">
                        <div className="text-xl">📖</div>
                        <div className="text-xs mt-1">Preview</div>
                      </div>
                    </div>
                  )}
                  
                  {/* Content Section - Compact */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-gray-900 mb-1 hover:text-blue-600 cursor-pointer"
                            onClick={() => router.push(`/blog/${post.id}`)}>
                          {post.title}
                        </h2>
                        
                        <div className="flex items-center gap-3 text-xs text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <User size={12} />
                            {post.author.name}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={12} />
                            {formatDate(post.createdAt)}
                          </div>
                          {!post.published && (
                            <span className="bg-yellow-100 text-yellow-700 px-1 py-0.5 rounded text-xs">
                              Draft
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleShareLink(post.id)}
                          className={`p-2 rounded transition-colors ${
                            copiedPostId === post.id 
                              ? 'text-green-600 bg-green-50' 
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                          }`}
                          title={copiedPostId === post.id ? "Link Copied!" : "Share Link"}
                        >
                          {copiedPostId === post.id ? (
                            <Check size={16} />
                          ) : (
                            <Share2 size={16} />
                          )}
                        </button>
                        
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => router.push(`/blog/${post.id}`)}
                              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                              title="View"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              onClick={() => router.push(`/blog/edit/${post.id}`)}
                              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                              title="Edit"
                            >
                              <Edit size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {post.excerpt && (
                      <p className="text-gray-700 mb-2 leading-snug text-sm line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}

                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {post.tags.slice(0, 3).map((tag, index) => (
                          <span
                            key={index}
                            className="flex items-center gap-1 bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-xs"
                          >
                            <Tag size={10} />
                            {tag}
                          </span>
                        ))}
                        {post.tags.length > 3 && (
                          <span className="text-gray-500 text-xs">+{post.tags.length - 3}</span>
                        )}
                      </div>
                    )}

                    <button
                      onClick={() => router.push(`/blog/${post.id}`)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      Read more →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogIndex;