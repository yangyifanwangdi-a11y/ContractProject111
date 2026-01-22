import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileSearch } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-[68px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-slate-900 text-white p-1.5 rounded-lg">
                <FileSearch size={18} strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                contract<span className="text-blue-600">.ai</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 mb-6">
              The AI-powered contract review platform trusted by over 15,000 founders and legal teams.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link to="/" className="hover:text-blue-600">Upload Contract</Link></li>
              <li><a href="#how-it-works" className="hover:text-blue-600">How It Works</a></li>
              <li><a href="#supported-contracts" className="hover:text-blue-600">Supported Contracts</a></li>
              <li><Link to="/legal" className="hover:text-blue-600">Security</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><Link to="/legal" className="hover:text-blue-600">Legal Compliance</Link></li>
              <li><Link to="/legal" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><a href="#" className="hover:text-blue-600">Contact</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
             <ul className="space-y-3 text-sm text-slate-600">
                <li><Link to="/legal" className="hover:text-blue-600">Terms of Service</Link></li>
                <li><Link to="/legal" className="hover:text-blue-600">Data Security</Link></li>
                <li><Link to="/legal" className="hover:text-blue-600">Cookie Policy</Link></li>
             </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">© 2026 Contract Review. All rights reserved.</p>
          <div className="flex gap-6">
            {/* Social icons placeholders */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;