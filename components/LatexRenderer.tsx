import React, { useEffect, useRef } from 'react';

// Since KaTeX is loaded from a CDN, we need to declare its auto-render function to TypeScript
declare global {
  interface Window {
    renderMathInElement: (element: HTMLElement, options?: any) => void;
  }
}

interface LatexRendererProps {
  content: string;
}

const LatexRenderer: React.FC<LatexRendererProps> = ({ content }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (container && window.renderMathInElement) {
      // Set the text content first, so KaTeX can find it
      container.textContent = content;
      // Let KaTeX find and render the math expressions
      window.renderMathInElement(container, {
        delimiters: [
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true },
        ],
        throwOnError: false,
      });
    }
  }, [content]);

  // Render a span that will be populated by the useEffect hook
  return <span ref={containerRef} />;
};

export default LatexRenderer;
