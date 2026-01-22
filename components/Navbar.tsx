import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileSearch, Menu, X } from 'lucide-react';

interface NavbarProps {
  onUploadClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onUploadClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
     if (location.pathname === '/') {
       e.preventDefault();
       onUploadClick();
     }
     // If not on home, the Link component handles navigation, 
     // and we pass state to trigger the shake on mount.
  };

  // Increased padding as requested: py-5 scrolled, py-8 unscrolled
  const navClasses = `fixed top-0 w-full z-50 transition-all duration-300 ${
    scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-5' : 'bg-transparent py-8'
  }`;

  return (
    <nav className={navClasses}>
      <div className="container mx-auto px-4 md:px-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          state={{ scrollToUpload: true }}
          className="flex items-center gap-2 group"
          onClick={handleLogoClick}
        >
          <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:scale-105 transition-transform">
            <FileSearch size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            contract<span className="text-blue-600">.ai</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={onUploadClick}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Upload Contract
          </button>
          
          <Link 
            to="/legal" 
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Security & Legal
          </Link>
          
          <button 
            onClick={() => handleScrollToSection('supported-contracts')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Supported Contracts
          </button>

          <button 
            onClick={() => handleScrollToSection('how-it-works')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            How It Works
          </button>

          <button 
            onClick={() => handleScrollToSection('contact')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Contact
          </button>

          <a 
            href="#" 
            className="text-sm font-bold text-white bg-slate-900 px-5 py-2.5 rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200/50"
          >
            Log in
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-lg p-4 flex flex-col gap-4 md:hidden">
          <button onClick={onUploadClick} className="text-left py-2 font-medium text-slate-600">Upload Contract</button>
          <Link to="/legal" className="text-left py-2 font-medium text-slate-600" onClick={() => setMobileMenuOpen(false)}>Security & Legal</Link>
          <button onClick={() => handleScrollToSection('supported-contracts')} className="text-left py-2 font-medium text-slate-600">Supported Contracts</button>
          <button onClick={() => handleScrollToSection('how-it-works')} className="text-left py-2 font-medium text-slate-600">How It Works</button>
          <button onClick={() => handleScrollToSection('contact')} className="text-left py-2 font-medium text-slate-600">Contact</button>
          <a href="#" className="text-left py-2 font-medium text-slate-900">Log in</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;