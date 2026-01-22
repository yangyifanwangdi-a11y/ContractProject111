import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SECURITY_PRIVACY_TEXT, LEGAL_COMPLIANCE_TEXT } from '../constants';

const Legal: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Helper to parse text and apply basic formatting
  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const trimmedLine = line.trim();
      if (trimmedLine === '') return <div key={i} className="h-4" />;
      
      // Check for special key-value pairs (Email, Response time) to style distinctly
      if (trimmedLine.startsWith('Email:') || trimmedLine.startsWith('Response time:')) {
        const [label, value] = trimmedLine.split(':');
        return (
          <p key={i} className="mb-2 text-lg text-slate-800">
            <span className="font-bold">{label}:</span> {value}
          </p>
        );
      }

      // Check for headings (e.g., "1. Title" or specific section titles)
      const isHeading = /^\d+\./.test(trimmedLine) || 
                        trimmedLine.includes("Security & Privacy") || 
                        trimmedLine.includes("Legal Compliance") ||
                        (trimmedLine.length < 50 && !trimmedLine.endsWith('.') && !trimmedLine.startsWith('*'));

      // Check for bullet points
      const isBullet = trimmedLine.startsWith('*');

      if (isHeading) {
        return <h3 key={i} className="text-xl font-bold text-slate-900 mt-8 mb-4">{trimmedLine}</h3>;
      }
      
      if (isBullet) {
        return (
          <div key={i} className="flex gap-2 mb-2 ml-4">
            <span className="text-slate-400">•</span>
            <p className="text-slate-700 leading-relaxed">{trimmedLine.substring(1).trim()}</p>
          </div>
        );
      }

      return <p key={i} className="mb-4 text-slate-700 leading-relaxed text-lg">{trimmedLine}</p>;
    });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      {/* Navigate to Home with state to trigger upload shake */}
      <Navbar onUploadClick={() => navigate('/', { state: { scrollToUpload: true } })} />

      <div className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-[68px] max-w-6xl">
          <div className="text-center mb-20">
             <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3 block">Transparency First</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Legal Compliance & Data Protection</h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-3xl mx-auto">We believe in complete transparency. Your data security and our legal commitments are detailed below.</p>
          </div>

          <div className="mb-24">
             <div className="max-w-none">
               {renderFormattedText(SECURITY_PRIVACY_TEXT)}
             </div>
          </div>

          <div>
             <div className="max-w-none">
               {renderFormattedText(LEGAL_COMPLIANCE_TEXT)}
             </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Legal;