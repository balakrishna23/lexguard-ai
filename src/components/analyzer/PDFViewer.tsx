import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';

// Set worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

interface PDFViewerProps {
  file: File | string | null;
  highlightY?: number;
  highlightPage?: number;
}

export const PDFViewer = ({ file, highlightY, highlightPage }: PDFViewerProps) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  const changePage = (offset: number) => {
    setPageNumber(prev => Math.min(Math.max(1, prev + offset), numPages || 1));
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
      <div className="bg-white border-b border-slate-200 p-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => changePage(-1)} disabled={pageNumber <= 1} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium text-slate-600">
            Page {pageNumber} of {numPages || '--'}
          </span>
          <button onClick={() => changePage(1)} disabled={pageNumber >= (numPages || 1)} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="p-1 hover:bg-slate-100 rounded">
            <ZoomOut className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium w-12 text-center">{Math.round(scale * 100)}%</span>
          <button onClick={() => setScale(s => Math.min(2, s + 0.1))} className="p-1 hover:bg-slate-100 rounded">
            <ZoomIn className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 flex justify-center scrollbar-hide">
        {file ? (
          <div className="relative shadow-lg">
            <Document
              file={file}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="p-12 text-slate-400">Loading PDF...</div>}
            >
              <Page 
                pageNumber={pageNumber} 
                scale={scale} 
                renderAnnotationLayer={false}
                renderTextLayer={true}
              />
            </Document>
            
            {highlightPage === pageNumber && highlightY && (
              <div 
                className="absolute left-0 right-0 bg-yellow-400/30 border-y border-yellow-500/50 pointer-events-none"
                style={{ top: `${highlightY * scale}px`, height: `${24 * scale}px` }}
              />
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 italic">
            No document to display
          </div>
        )}
      </div>
    </div>
  );
};
