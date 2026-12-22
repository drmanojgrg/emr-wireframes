'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { PANoteEntry } from '@/types';
import { FirebaseService } from '@/services/firebaseService';
import { format } from 'date-fns';
import { Save, History, FileText, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface PANotesEditorProps {
  taskId: string;
  patientFin: string;
  currentNote?: string;
  onSave?: (note: string) => void;
  className?: string;
}

export const PANotesEditor: React.FC<PANotesEditorProps> = ({
  taskId,
  patientFin,
  currentNote = '',
  onSave,
  className = ''
}) => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<PANoteEntry[]>([]);
  const [currentNoteContent, setCurrentNoteContent] = useState(currentNote);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [editingQuickText, setEditingQuickText] = useState<string | null>(null);
  const [editQuickTextContent, setEditQuickTextContent] = useState('');

  // Common PA note quick texts (editable)
  const [quickTexts, setQuickTexts] = useState([
    {
      id: 'approve_ip',
      label: 'Approve IP',
      text: 'After review of clinical documentation, patient meets medical necessity for inpatient level of care. Clinical criteria satisfied.'
    },
    {
      id: 'approve_obs',
      label: 'Approve OBS',
      text: 'Patient meets observation level of care criteria. Does not meet inpatient medical necessity at this time.'
    },
    {
      id: 'deny_medical_necessity',
      label: 'Deny - No Medical Necessity',
      text: 'After clinical review, medical necessity for requested level of care is not met based on available documentation.'
    },
    {
      id: 'request_p2p',
      label: 'Request P2P',
      text: 'Clinical case requires peer-to-peer discussion with payer medical director. P2P scheduled to discuss medical necessity.'
    },
    {
      id: 'documentation_insufficient',
      label: 'Insufficient Documentation',
      text: 'Additional clinical documentation required to determine appropriate level of care. Recommend physician clarification.'
    }
  ]);

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true);
      const noteHistory = await FirebaseService.getPANotes(taskId);
      setNotes(noteHistory);
    } catch (error) {
      console.error('Error loading PA notes:', error);
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const handleSave = async () => {
    if (!user || !currentNoteContent.trim()) return;

    try {
      setSaving(true);
      
      const noteEntry: Omit<PANoteEntry, 'id'> = {
        taskId,
        patientFin,
        physicianId: user.uid,
        physicianName: user.displayName,
        noteContent: currentNoteContent,
        noteType: 'REVIEW',
        isTemplate: !!selectedTemplate,
        templateUsed: selectedTemplate || undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
        version: 1
      };

      await FirebaseService.savePANote(noteEntry);
      await loadNotes();
      
      if (onSave) {
        onSave(currentNoteContent);
      }
    } catch (error) {
      console.error('Error saving PA note:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleQuickTextSelect = (quickText: typeof quickTexts[0]) => {
    setCurrentNoteContent(prevContent => {
      const newContent = prevContent ? prevContent + '\n\n' + quickText.text : quickText.text;
      return newContent;
    });
    setSelectedTemplate(quickText.id);
  };

  const handleEditQuickText = (quickText: typeof quickTexts[0]) => {
    setEditingQuickText(quickText.id);
    setEditQuickTextContent(quickText.text);
  };

  const handleSaveQuickText = (id: string) => {
    setQuickTexts(prev => prev.map(qt => 
      qt.id === id 
        ? { ...qt, text: editQuickTextContent }
        : qt
    ));
    setEditingQuickText(null);
    setEditQuickTextContent('');
  };

  const handleCancelEditQuickText = () => {
    setEditingQuickText(null);
    setEditQuickTextContent('');
  };

  const formatNoteType = (type: string) => {
    return type.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="h-5 w-5 text-gray-400 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">PA Notes</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
            >
              <History className="h-4 w-4 mr-1" />
              History ({notes.length})
            </button>
          </div>
        </div>
      </div>

      {/* Quick Text Buttons */}
      <div className="px-6 py-4 border-b border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Quick Text Options
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {quickTexts.map((quickText) => (
            <div key={quickText.id} className="relative">
              <button
                onClick={() => handleQuickTextSelect(quickText)}
                className="text-left px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-md hover:bg-blue-50 hover:border-blue-300 transition-colors"
                title={quickText.text}
              >
                {quickText.label}
              </button>
              <button
                onClick={() => handleEditQuickText(quickText)}
                className="absolute top-0 right-0 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-bl-md rounded-tr-md hover:bg-yellow-200 transition-colors"
                title="Edit Quick Text"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Click any button to add quick text to your note. Text will be appended to existing content.
        </p>
      </div>

      {/* Note Editor */}
      <div className="px-6 py-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          PA Note Content
        </label>
        <textarea
          value={currentNoteContent}
          onChange={(e) => setCurrentNoteContent(e.target.value)}
          rows={8}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your physician advisor notes here..."
        />
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving || !currentNoteContent.trim()}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save Note'}
          </button>
        </div>
      </div>

      {/* Note History */}
      {showHistory && (
        <div className="px-6 py-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-4">Note History</h4>
          {loading ? (
            <div className="text-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          ) : notes.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No previous notes</p>
          ) : (
            <div className="space-y-4">
              {notes.map((note) => (
                <div key={note.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">
                        {note.physicianName}
                      </span>
                      <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {formatNoteType(note.noteType)}
                      </span>
                      {note.isTemplate && (
                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Template
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">
                      {format(note.createdAt, 'MMM dd, yyyy HH:mm')}
                      {note.version > 1 && ` (v${note.version})`}
                    </div>
                  </div>
                  <div className="text-sm text-gray-700 whitespace-pre-wrap">
                    {note.noteContent}
                  </div>
                  {note.editHistory && note.editHistory.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <p className="text-xs text-gray-500">
                        Last edited: {format(note.editHistory[0].editedAt, 'MMM dd, yyyy HH:mm')}
                        {note.editHistory[0].changeReason && ` - ${note.editHistory[0].changeReason}`}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick Text Editor Modal */}
      {editingQuickText && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-auto p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              Edit Quick Text
            </h4>
            <textarea
              value={editQuickTextContent}
              onChange={(e) => setEditQuickTextContent(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Edit your quick text here..."
            />
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => handleSaveQuickText(editingQuickText!)}
                disabled={saving || !editQuickTextContent.trim()}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save Quick Text'}
              </button>
            </div>
            <button
              onClick={handleCancelEditQuickText}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              title="Close"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
