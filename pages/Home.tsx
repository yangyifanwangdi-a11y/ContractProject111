import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import UploadBox from '../components/ui/UploadBox';
import ComparisonSlider from '../components/ui/ComparisonSlider';
import { CONTRACT_TYPES, COMPARISON_DATA } from '../constants';
import { TabCategory } from '../types';
import * as Icons from 'lucide-react';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabCategory>(TabCategory.Employment);
  const [shakeHeroUpload, setShakeHeroUpload] = useState(0);
  const [shakeSecondaryUpload, setShakeSecondaryUpload] = useState(0);
  
  const heroUploadRef = useRef<HTMLDivElement>(null);
  const secondaryUploadRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const handleUploadNavClick = () => {
    // Check if secondary upload is in view
    const secondaryInView = secondaryUploadRef.current && 
      secondaryUploadRef.current.getBoundingClientRect().top < window.innerHeight &&
      secondaryUploadRef.current.getBoundingClientRect().bottom > 0;

    const heroInView = heroUploadRef.current &&
      heroUploadRef.current.getBoundingClientRect().top < window.innerHeight &&
      heroUploadRef.current.getBoundingClientRect().bottom > 0;

    if (heroInView) {
      setShakeHeroUpload(prev => prev + 1);
    } else if (secondaryInView) {
      setShakeSecondaryUpload(prev => prev + 1);
    } else {
      // Scroll to hero
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Shake after scroll approx time
      setTimeout(() => setShakeHeroUpload(prev => prev + 1), 800);
    }
  };

  // Handle incoming navigation with shake request
  useEffect(() => {
    if (location.state && (location.state as any).scrollToUpload) {
       // Allow a brief moment for layout/scroll to settle if needed, or trigger immediately
       setTimeout(() => {
         handleUploadNavClick();
         // Clear state to avoid re-triggering on refresh
         window.history.replaceState({}, document.title);
       }, 100);
    }
  }, [location]);

  // Icon helper - Update: Don't turn blue on hover, just slight darkening
  const getIcon = (name: string) => {
    // @ts-ignore
    const IconComponent = Icons[name.charAt(0).toUpperCase() + name.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase())];
    return IconComponent ? <IconComponent className="w-6 h-6 text-slate-600 group-hover:text-slate-900 transition-colors" /> : <Icons.FileText className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar onUploadClick={handleUploadNavClick} />

      {/* Hero Section - Increased vertical spacing and ensured centering */}
      <section className="relative pt-40 pb-32 lg:pt-48 lg:pb-40 overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white"></div>
        
        <div className="container mx-auto px-4 md:px-[68px]">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-base font-semibold mb-6 border border-blue-100">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                AI-Powered Contract Risk Analysis
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Spot Contract Risks <br/>
                <span className="text-blue-600">Before You Sign.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                Upload your contract to get a plain-English risk summary, red flags, unfair terms, and negotiation-ready rewrite suggestions — in minutes.
              </p>
              
              {/* Social Proof */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                        <img src={`https://picsum.photos/seed/${i}/40/40`} alt="User" className="w-full h-full object-cover" />
                     </div>
                   ))}
                   <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-50 flex items-center justify-center text-xs font-bold text-slate-600 shadow-sm">
                     +15k
                   </div>
                </div>
                <div className="text-sm">
                  <div className="font-bold text-slate-900">Trusted by 15,000+</div>
                  <div className="text-slate-500">Founders & in-house legal teams</div>
                </div>
              </div>
            </div>

            {/* Right Content - Upload */}
            <div ref={heroUploadRef} className="relative z-10">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-[2rem] blur-2xl opacity-50 -z-10"></div>
              <UploadBox shakeTrigger={shakeHeroUpload} />
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-[68px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">From Raw Contract to Clear Insights</h2>
            <p className="text-lg text-slate-600">See how our AI transforms dense legal text into structured, actionable review notes.</p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {Object.values(TabCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === cat 
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-200 transform scale-105' 
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* New Interactive Reveal Component */}
          <div className="mx-auto">
             <ComparisonSlider data={COMPARISON_DATA[activeTab]} />
          </div>
        </div>
      </section>

      {/* Supported Contracts Section */}
      <section id="supported-contracts" className="py-24 bg-slate-50/50">
        <div className="container mx-auto px-4 md:px-[68px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Supports 40+ Common Contract Types</h2>
            <p className="text-lg text-slate-600">Built on common law standards (UK & US) and trained on real-world legal structures.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CONTRACT_TYPES.map((type) => (
              <div 
                key={type.id} 
                className="group p-6 bg-white rounded-xl border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-4 inline-block p-3 bg-slate-50 rounded-lg group-hover:bg-slate-100 group-hover:scale-110 group-hover:rotate-[-8deg] transition-all duration-300">
                  {getIcon(type.icon)}
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{type.name}</h3>
                <p className="text-sm text-slate-500">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section - Updated from Dark to White Theme */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl opacity-60 -translate-y-1/3 translate-x-1/3 pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-[68px] relative">
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <div className="absolute -left-12 -top-12 text-blue-100 opacity-20">
                  <Icons.Shield size={400} />
               </div>
               <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 relative z-10">Built for Legal Accuracy, <br/>Not Just Speed</h2>
               <p className="text-slate-600 text-xl mb-10 leading-relaxed relative z-10">
                 Our AI doesn’t just summarize. It reviews contracts clause by clause, flags legal risks, highlights missing protections, and suggests improvements based on common law standards.
               </p>
               <div className="inline-flex items-center gap-3 bg-blue-50 rounded-xl px-5 py-3 border border-blue-100 text-blue-900 font-medium relative z-10">
                 <Icons.Users size={20} className="text-blue-600"/>
                 Designed for founders, legal teams, and professionals.
               </div>
            </div>
            
            <div className="grid gap-6">
              {[
                { title: "Clause-level risk detection", desc: "Granular analysis of every sentence.", icon: <Icons.Search className="w-6 h-6 text-indigo-600" /> },
                { title: "Identification of unfair terms", desc: "Know exactly what you're giving up.", icon: <Icons.AlertCircle className="w-6 h-6 text-red-600" /> },
                { title: "Practical negotiation leverage", desc: "Get specific language to push back.", icon: <Icons.MessageSquarePlus className="w-6 h-6 text-emerald-600" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-6 p-6 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all duration-300">
                   <div className="bg-slate-50 p-4 rounded-xl shrink-0">
                     {item.icon}
                   </div>
                   <div>
                     <h4 className="font-bold text-xl text-slate-900 mb-2">{item.title}</h4>
                     <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-[68px]">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Steps */}
            <div className="flex-1 space-y-2">
              <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
                <p className="text-lg text-slate-600">From upload to legal insights in under 60 seconds.</p>
              </div>

              <div>
                {[
                  { step: "01", title: "Upload Your Contract", desc: "Drag & drop your file—no signup, no setup, just instant upload." },
                  { step: "02", title: "AI Scans Every Clause", desc: "Spot risks, catch unfair terms, and highlight missing protections—automatically." },
                  { step: "03", title: "Get Clear Legal Insights", desc: "See a concise summary, red flags, and suggested fixes in minutes." }
                ].map((item, index, arr) => (
                  <div key={item.step} className="relative pl-20 py-2 group">
                    {/* Continuous Vertical Line - Dashed and Centered */}
                    {index !== arr.length - 1 && (
                      <div className="absolute left-8 top-12 bottom-0 border-l-2 border-dashed border-slate-200 -ml-[1px] group-hover:border-blue-200 transition-colors"></div>
                    )}
                    
                    {/* Step Circle */}
                    <div className="absolute left-2 top-0 w-12 h-12 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center text-blue-600 font-bold shadow-sm z-10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {item.step}
                    </div>

                    {/* Content */}
                    <div className="mb-12">
                       <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                       <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Placeholder */}
            <div className="flex-1 w-full">
              <div className="aspect-video bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] transition-all">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-white opacity-50"></div>
                <div className="w-20 h-20 bg-blue-600 rounded-full shadow-xl shadow-blue-200 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                   <Icons.Play className="ml-1 text-white w-8 h-8" fill="currentColor" />
                </div>
                <p className="mt-6 font-semibold text-slate-900 z-10">Watch how it works in 60 seconds</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Upload CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>
        <div className="container mx-auto px-4 md:px-[68px] relative">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Ready to Review Your Contract?</h2>
            <p className="text-xl text-slate-600">Upload your document and get a structured legal review in minutes.</p>
          </div>
          
          <div ref={secondaryUploadRef} className="max-w-2xl mx-auto">
             <UploadBox isSecondary shakeTrigger={shakeSecondaryUpload} />
          </div>
        </div>
      </section>

      {/* Blog Section - Improved button alignment */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-[68px]">
           <h2 className="text-3xl font-bold text-slate-900 mb-12">Latest from the Blog</h2>
           <div className="grid md:grid-cols-3 gap-8">
             {[
               { title: "How to Spot Contract Risks Before Signing", desc: "Learn the key clauses most commonly overlooked by businesses and freelancers alike.", img: "https://picsum.photos/seed/law1/600/400" },
               { title: "Negotiation Tips for Freelancers and Startups", desc: "Practical strategies to improve your contract terms and gain leverage.", img: "https://picsum.photos/seed/law2/600/400" },
               { title: "Understanding Common Legal Terms Quickly", desc: "A simple guide to clauses, obligations, and protections for non-lawyers.", img: "https://picsum.photos/seed/law3/600/400" }
             ].map((post, i) => (
               <div key={i} className="flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                  <div className="h-48 overflow-hidden relative shrink-0">
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors z-10"></div>
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="font-bold text-xl text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">{post.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">{post.desc}</p>
                    <div className="mt-auto pt-4">
                      <span className="text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Read Article <Icons.ArrowRight size={14}/></span>
                    </div>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Contact Section - Reduced email font size to text-lg */}
      <section id="contact" className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-[68px] text-center max-w-2xl">
           <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-2xl mb-8">
             <Icons.Mail className="text-blue-600 w-8 h-8" />
           </div>
           <h2 className="text-4xl font-bold text-slate-900 mb-4">Stay Updated on Legal AI</h2>
           <p className="text-slate-600 mb-10 text-lg">Get product updates, legal tips, and contract review best practices.</p>
           
           <div className="flex flex-col sm:flex-row gap-4 mb-10">
             <input 
               type="email" 
               placeholder="Enter your email" 
               className="flex-1 px-6 py-4 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 shadow-sm transition-all"
             />
             <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
               Get Updates
             </button>
           </div>
           
           <p className="text-slate-500 text-sm">
             Have questions or enterprise needs?<br/>
             <a href="mailto:support@contract.ai" className="text-blue-600 font-bold hover:underline text-lg">Contact us at: support@contract.ai</a>
           </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;