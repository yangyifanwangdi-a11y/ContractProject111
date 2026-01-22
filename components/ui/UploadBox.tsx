import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, Shield } from 'lucide-react';

interface UploadBoxProps {
  shakeTrigger?: number; // Changing this value triggers shake
  isSecondary?: boolean;
}

const UploadBox: React.FC<UploadBoxProps> = ({ shakeTrigger = 0, isSecondary = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isAnalyzed, setIsAnalyzed] = useState(false);

  useEffect(() => {
    if (shakeTrigger > 0) {
      setIsShaking(true);
      const timer = setTimeout(() => setIsShaking(false), 500);
      return () => clearTimeout(timer);
    }
  }, [shakeTrigger]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (uploadedFile: File) => {
    setFile(uploadedFile);
    // Simulate upload and analysis
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      if (p >= 100) {
        clearInterval(interval);
        setIsAnalyzed(true);
      }
      setProgress(p);
    }, 50);
  };

  return (
    <div className="w-full">
      <div 
        className={`
          relative bg-white rounded-2xl px-10 py-14 shadow-xl transition-all duration-300
          ${isSecondary ? 'border-2 border-slate-100' : 'border border-slate-100 shadow-2xl'}
          ${isDragging ? 'border-blue-500 ring-4 ring-blue-50 scale-[1.02]' : ''}
          ${isShaking ? 'shake ring-4 ring-red-100 border-red-300' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!file ? (
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 p-4 rounded-full mb-6">
              <Upload className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Upload Contract
            </h3>
            <p className="text-slate-500 mb-8 text-sm">
              Drag & drop your contract here (PDF, DOCX, TXT)
            </p>
            
            <label className="relative inline-flex group cursor-pointer">
              <div className="absolute transition-all duration-1000 opacity-75 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-gradient-slow"></div>
              <button className="relative inline-flex items-center justify-center px-8 py-4 text-xl font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 pointer-events-none">
                Upload Contract
              </button>
              <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileInput} accept=".pdf,.docx,.txt" />
            </label>
            
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-100 text-green-800 text-base font-bold px-3 py-1 rounded-full border border-green-200 whitespace-nowrap">
              Your contract stays private. We never store or reuse your documents.
            </div>

            <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Shield className="w-3 h-3" />
              <span>Auto-deleted in 24 hours · Encrypted & confidential · No training on your files</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center py-4">
            {isAnalyzed ? (
              <div className="animate-in fade-in zoom-in duration-300">
                <div className="bg-green-100 p-4 rounded-full mb-4 mx-auto w-fit">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Analysis Complete!</h3>
                <p className="text-slate-500 mb-6">We've found 3 critical risks and 5 suggestions.</p>
                <button className="bg-slate-900 text-white font-bold py-3 px-8 rounded-xl hover:bg-slate-800 transition-colors">
                  View Full Report
                </button>
              </div>
            ) : (
              <div className="w-full">
                <div className="flex items-center justify-center mb-6">
                  <FileText className="w-12 h-12 text-blue-500 animate-pulse" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Analyzing {file.name}...</h3>
                <div className="w-full bg-slate-100 rounded-full h-2.5 mb-1 overflow-hidden">
                  <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-75" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="text-xs text-slate-400 text-right">{progress}%</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadBox;