'use client'

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { db, storage } from '@/lib/firebase';
import { doc, getDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Edit3, Eye, Save, ArrowLeft, Trash2, Upload, X } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import Jodit Editor to avoid SSR issues
const JoditEditor = dynamic(() => import('@/components/JoditEditor'), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">Loading editor...</div>
});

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

const EditBlogPost = () => {
  const router = useRouter();
  const params = useParams();
  const { user, loading } = useAuth();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [preview, setPreview] = useState(false);
  const [loadingPost, setLoadingPost] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [post, setPost] = useState({
    title: '',
    content: '',
    excerpt: '',
    tags: [] as string[],
    published: false,
    heroImage: ''
  });

  const [originalPost, setOriginalPost] = useState<BlogPost | null>(null);

  // Check if user is admin
  const isAdmin = user?.email === 'drmanojgrg@gmail.com';
  const postId = params?.id as string;

  const handleHeroImageUpload = async (file: File) => {
    if (!isAdmin || !file) return;
    
    setUploading(true);
    try {
      // Create a unique filename
      const fileName = `blog-heroes/${Date.now()}-${file.name}`;
      const storageRef = ref(storage, fileName);
      
      // Upload file
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      // Update post state
      setPost({ ...post, heroImage: downloadURL });
      
    } catch (error) {
      console.error('Error uploading hero image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        handleHeroImageUpload(file);
      } else {
        alert('Please upload an image file');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      handleHeroImageUpload(file);
    }
  };

  const removeHeroImage = () => {
    setPost({ ...post, heroImage: '' });
  };

  useEffect(() => {
    if (postId && !loading) {
      fetchPost();
    }
  }, [postId, loading]);

  const fetchPost = async () => {
    if (!isAdmin) {
      setNotFound(true);
      setLoadingPost(false);
      return;
    }

    setLoadingPost(true);
    try {
      const docRef = doc(db, 'blogPosts', postId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const postData = { id: docSnap.id, ...docSnap.data() } as BlogPost;
        setOriginalPost(postData);
        setPost({
          title: postData.title,
          content: postData.content,
          excerpt: postData.excerpt || '',
          tags: postData.tags || [],
          published: postData.published,
          heroImage: postData.heroImage || ''
        });
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      setNotFound(true);
    } finally {
      setLoadingPost(false);
    }
  };

  const handleSave = async (publishNow?: boolean) => {
    if (!isAdmin || !originalPost) return;
    
    setSaving(true);
    try {
      // Determine the published status
      let publishedStatus;
      if (publishNow === true) {
        publishedStatus = true; // Explicitly publish
      } else if (publishNow === false) {
        publishedStatus = false; // Explicitly save as draft
      } else {
        publishedStatus = post.published; // Keep current status
      }

      const updatedPost = {
        title: post.title,
        content: post.content,
        excerpt: post.excerpt,
        tags: post.tags,
        published: publishedStatus,
        updatedAt: serverTimestamp(),
        slug: post.title.toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
        heroImage: post.heroImage
      };


      const docRef = doc(db, 'blogPosts', postId);
      await updateDoc(docRef, updatedPost);
      
      // Update local state to reflect the change
      setPost(prevPost => ({
        ...prevPost,
        published: publishedStatus
      }));
      
      router.push('/blog');
    } catch (error) {
      console.error('Error updating blog post:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!isAdmin || !originalPost) return;
    
    const confirmed = window.confirm(
      `Are you sure you want to delete "${originalPost.title}"? This action cannot be undone.`
    );
    
    if (!confirmed) return;

    setDeleting(true);
    try {
      const docRef = doc(db, 'blogPosts', postId);
      await deleteDoc(docRef);
      
      router.push('/blog');
    } catch (error) {
      console.error('Error deleting blog post:', error);
    } finally {
      setDeleting(false);
    }
  };

  if (loading || loadingPost) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-blue-600">Loading...</div>
      </div>
    );
  }

  if (notFound || !isAdmin) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center text-gray-900">
          <h1 className="text-2xl mb-4">
            {!isAdmin ? 'Access Denied' : 'Post Not Found'}
          </h1>
          <p className="text-gray-600 mb-4">
            {!isAdmin ? 'Only admin can edit blog posts' : 'The post you\'re trying to edit doesn\'t exist'}
          </p>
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
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/blog')}
              className="flex items-center gap-2 text-white/90 hover:text-white"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </button>
            <h1 className="text-2xl font-bold text-white">Edit Post</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPreview(!preview)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded"
            >
              <Eye size={16} />
              {preview ? 'Edit' : 'Preview'}
            </button>
            
            <button
              onClick={() => handleSave(false)}
              disabled={saving || !post.title}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white px-4 py-2 rounded"
            >
              <Save size={16} />
              Save Draft
            </button>
            
            <button
              onClick={() => handleSave(true)}
              disabled={saving || !post.title || !post.content}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded"
            >
              <Edit3 size={16} />
              {post.published ? 'Update & Publish' : 'Publish'}
            </button>

            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-4 py-2 rounded"
            >
              <Trash2 size={16} />
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {!preview ? (
          /* Edit Mode */
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={post.title}
                onChange={(e) => setPost({ ...post, title: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 text-xl font-semibold focus:outline-none focus:border-blue-500"
                placeholder="Enter your blog post title..."
              />
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Excerpt
              </label>
              <textarea
                value={post.excerpt}
                onChange={(e) => setPost({ ...post, excerpt: e.target.value })}
                rows={3}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500"
                placeholder="Brief description of your post..."
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Categories
              </label>
              <div className="flex flex-wrap gap-3">
                {['Utilization Review', 'Physician Advisor', 'Healthcare Policy', 'Clinical Workflows', 'Revenue Cycle', 'Case Management'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      const isSelected = post.tags.includes(tag);
                      if (isSelected) {
                        // Remove tag
                        setPost({ 
                          ...post, 
                          tags: post.tags.filter(t => t !== tag)
                        });
                      } else {
                        // Add tag
                        setPost({ 
                          ...post, 
                          tags: [...post.tags, tag]
                        });
                      }
                    }}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      post.tags.includes(tag)
                        ? 'bg-blue-600 text-white border-2 border-blue-500'
                        : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              
              {/* Selected tags display */}
              {post.tags.length > 0 && (
                <div className="mt-3 text-sm text-gray-600">
                  Selected: {post.tags.join(', ')}
                </div>
              )}
            </div>

            {/* Hero Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hero Image
              </label>
              
              {!post.heroImage ? (
                <div 
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  onDragEnter={(e) => e.preventDefault()}
                  className="border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-lg p-8 text-center cursor-pointer transition-colors"
                  onClick={() => document.getElementById('hero-upload-edit')?.click()}
                >
                  {uploading ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                      <p className="text-gray-600">Uploading image...</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <Upload size={32} className="text-gray-400" />
                      <div>
                        <p className="text-gray-900 mb-1">Drop your hero image here</p>
                        <p className="text-gray-600 text-sm">or click to browse (JPG, PNG, WebP)</p>
                      </div>
                    </div>
                  )}
                  
                  <input
                    id="hero-upload-edit"
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="relative">
                  <img 
                    src={post.heroImage} 
                    alt="Hero image preview"
                    className="w-full h-48 object-cover rounded-lg border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={removeHeroImage}
                    className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full"
                  >
                    <X size={16} />
                  </button>
                  <div className="mt-2">
                    <p className="text-sm text-green-600">✓ Hero image uploaded</p>
                    <button
                      type="button"
                      onClick={() => document.getElementById('hero-upload-edit')?.click()}
                      className="text-blue-600 hover:text-blue-700 text-sm mt-1"
                    >
                      Change image
                    </button>
                    <input
                      id="hero-upload-edit"
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Published Toggle */}
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-gray-700">
                <input
                  type="checkbox"
                  checked={post.published}
                  onChange={(e) => setPost({ ...post, published: e.target.checked })}
                  className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500"
                />
                Published
              </label>
              {!post.published && (
                <span className="text-yellow-700 text-sm">This post is currently a draft</span>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content *
                <span className="text-xs text-blue-600 ml-2">
                  (Rich text editor with image support)
                </span>
              </label>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <JoditEditor
                  value={post.content}
                  onChange={(content) => setPost({ ...post, content })}
                  placeholder="Write your blog post content here..."
                  height={1000}
                />
              </div>
            </div>
          </div>
        ) : (
          /* Preview Mode */
          <div className="prose max-w-none">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{post.title || 'Untitled Post'}</h1>
            
            {post.heroImage && (
              <img 
                src={post.heroImage} 
                alt="Hero image"
                className="w-full h-64 object-cover rounded-lg mb-6 shadow-lg"
              />
            )}
            
            {post.excerpt && (
              <p className="text-base text-gray-700 mb-6 italic">{post.excerpt}</p>
            )}
            
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            
            <div className="text-gray-800 leading-relaxed text-base prose max-w-none">
              {post.content ? (
                <div 
                  dangerouslySetInnerHTML={{ __html: post.content }}
                  className="jodit-preview"
                />
              ) : (
                <p className="text-gray-600 italic">No content yet...</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditBlogPost;