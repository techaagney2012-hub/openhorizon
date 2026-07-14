'use client';

import React from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import CodeBlock from './CodeBlock';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Configure marked to use custom renderer for code blocks
  const renderer = new marked.Renderer();
  
  renderer.code = (code, language) => {
    const lang = language || 'text';
    return `<div data-code-block="true" data-language="${lang}" data-code="${encodeURIComponent(code)}"></div>`;
  };

  const html = marked(content, { renderer });
  const sanitized = DOMPurify.sanitize(html);

  return (
    <div 
      className="markdown-content text-sm leading-relaxed"
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
