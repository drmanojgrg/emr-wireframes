'use client';

import React, { useRef, useMemo } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Jodit to avoid SSR issues
const JoditEditorComponent = dynamic(
  () => import('jodit-react'),
  { ssr: false }
);

interface JoditEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  height?: number;
}

const JoditEditor: React.FC<JoditEditorProps> = ({ 
  value, 
  onChange, 
  placeholder = 'Start typing...',
  height = 500 
}) => {
  const editor = useRef(null);

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder,
      height: height,
      uploader: {
        insertImageAsBase64URI: true // Store images as base64 for simplicity
      },
      buttons: [
        'bold',
        'italic',
        'underline',
        '|',
        'ul',
        'ol',
        '|',
        'font',
        'fontsize',
        '|',
        'outdent',
        'indent',
        'align',
        '|',
        'link',
        'image',
        '|',
        'undo',
        'redo',
        '|',
        'hr',
        'table',
        'preview',
        'fullsize'
      ],
      toolbarAdaptive: false,
      toolbarSticky: false,
      style: {
        background: '#ffffff',
        color: '#111827',
        font: '16px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      },
      table: {
        allowCellResize: true,
        useExtraClassesOptions: true
      },
      enter: 'p' as const // Use paragraphs instead of divs
    }),
    [placeholder, height]
  );

  return (
    <div className="jodit-editor-wrapper w-full max-w-full overflow-x-auto">
      <JoditEditorComponent
        ref={editor}
        value={value}
        config={config}
        onBlur={onChange}
        onChange={() => {}} // Use onBlur for better performance
      />
    </div>
  );
};

export default JoditEditor;
