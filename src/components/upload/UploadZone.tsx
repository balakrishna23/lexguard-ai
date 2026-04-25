import React, { useCallback, useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  onTextSubmit: (text: string) => void;
}

export const UploadZone = ({ onFileSelect, onTextSubmit }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [showTextarea, setShowTextarea] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.type === 'text/plain')) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="space-y-6">
      {!showTextarea ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-200 flex flex-col items-center justify-center text-center cursor-pointer",
            isDragging ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50"
          )}
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept=".pdf,.docx,.txt"
            onChange={handleFileChange}
          />
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Upload your contract</h3>
          <p className="text-slate-500 mb-6 max-w-xs">
            Drag and drop your PDF, DOCX, or TXT file here. Max 10MB.
          </p>
          <Button variant="outline">Select File</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Paste Contract Text</h3>
            <button onClick={() => setShowTextarea(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <textarea
            className="w-full h-64 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none font-sans text-sm"
            placeholder="Paste the full text of your contract here..."
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
          />
          <Button 
            className="w-full" 
            disabled={!pastedText.trim()} 
            onClick={() => onTextSubmit(pastedText)}
          >
            Analyze Text
          </Button>
        </div>
      )}

      {!showTextarea && (
        <button
          onClick={() => setShowTextarea(true)}
          className="w-full flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <FileText className="w-4 h-4" />
          Or paste contract text manually
        </button>
      )}
    </div>
  );
};
