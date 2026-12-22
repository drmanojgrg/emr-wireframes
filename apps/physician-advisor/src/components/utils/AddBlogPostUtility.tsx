'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { urpaWorkflowPost } from '@/data/blog-post-data';

export default function AddBlogPostUtility() {
  const [status, setStatus] = useState<'idle' | 'adding' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const addBlogPost = async () => {
    try {
      setStatus('adding');
      setMessage('Adding blog post to Firebase...');
      
      if (db) {
        const docRef = await addDoc(collection(db, 'posts'), urpaWorkflowPost);
        setStatus('success');
        setMessage(`Blog post added successfully! Document ID: ${docRef.id}`);
      } else {
        throw new Error('Firebase not available');
      }
    } catch (error) {
      console.error('Error adding blog post:', error);
      setStatus('error');
      setMessage(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Add UR-PA Workflow Blog Post</h1>
        
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Post Preview:</h2>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold text-gray-900">{urpaWorkflowPost.title}</h3>
            <p className="text-sm text-gray-600 mt-1">By {urpaWorkflowPost.author}</p>
            <p className="text-sm text-gray-500">{urpaWorkflowPost.readTime} • {urpaWorkflowPost.category}</p>
            <p className="text-gray-700 mt-3">{urpaWorkflowPost.excerpt}</p>
            <div className="mt-3">
              <div className="flex flex-wrap gap-2">
                {urpaWorkflowPost.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={addBlogPost}
            disabled={status === 'adding' || status === 'success'}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              status === 'success' 
                ? 'bg-green-600 text-white cursor-not-allowed' 
                : status === 'adding'
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {status === 'adding' ? 'Adding...' : status === 'success' ? 'Added!' : 'Add Blog Post'}
          </button>
          
          {status !== 'idle' && (
            <div className={`flex items-center space-x-2 ${
              status === 'success' ? 'text-green-600' : 
              status === 'error' ? 'text-red-600' : 'text-gray-600'
            }`}>
              {status === 'adding' && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              )}
              <span className="text-sm">{message}</span>
            </div>
          )}
        </div>

        {status === 'success' && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Success!</h3>
            <p className="text-green-700">
              The UR-PA Workflow Evolution blog post has been successfully added to your blog. 
              You can now view it on the blog homepage.
            </p>
            <a 
              href="/blog" 
              className="inline-block mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              View Blog
            </a>
          </div>
        )}
      </div>
    </div>
  );
}