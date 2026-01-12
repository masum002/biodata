
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Download, 
  Mail, 
  Linkedin, 
  Facebook, 
  Instagram, 
  CheckCircle2,
  Lock,
  MessageCircle
} from 'lucide-react';
import SectionHeading from './components/SectionHeading';
import { 
  PERSONAL_DETAILS, 
  EDUCATION, 
  CAREER, 
  FAMILY, 
  HOBBIES, 
  GALLERY_IMAGES 
} from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-md py-3' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-blue-900 tracking-tighter">
            BIO<span className="text-blue-600">DATA</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { label: 'About', id: 'about' },
              { label: 'Personal', id: 'personal' },
              { label: 'Timeline', id: 'timeline' },
              { label: 'Family', id: 'family' },
              { label: 'Gallery', id: 'gallery' }
            ].map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button 
              onClick={handleDownloadPDF}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all flex items-center shadow-lg shadow-blue-200"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl p-6 flex flex-col space-y-4">
            {[
              { label: 'About', id: 'about' },
              { label: 'Personal Info', id: 'personal' },
              { label: 'Education & Career', id: 'timeline' },
              { label: 'Family', id: 'family' },
              { label: 'Gallery', id: 'gallery' }
            ].map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-lg font-medium text-slate-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button 
              onClick={handleDownloadPDF}
              className="bg-blue-600 text-white w-full py-3 rounded-xl flex justify-center items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 md:pt-48 md:pb-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-64 h-64 md:w-80 md:h-80 relative flex-shrink-0">
              <div className="absolute inset-0 bg-blue-100 rounded-3xl rotate-6"></div>
            
            <img  src="https://photos.app.goo.gl/ATnMTXrcpE4ZU3JP7?auto=format&fit=crop&q=80&w=400&h=400" 
                alt="Profile" 
                className="relative z-10 w-full h-full object-cover rounded-3xl border-4 border-white shadow-2xl"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-3 block">Welcome to my profile</span>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4 leading-tight">
                Arifur Rahman
              </h1>
              <h3 className="text-xl md:text-2xl text-slate-600 font-medium mb-6">
                
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-2xl">
                I am a visionary tech professional passionate about simplifying lives through technology. 
                I believe in balancing a successful career with a fulfilling personal life. 
                My focus lies in clean code, mindful living, and continuous self-improvement.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 no-print">
                <a 
                  href="mailto:contact@example.com" 
                  className="bg-blue-900 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-800 transition-all flex items-center shadow-xl shadow-blue-100"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Me
                </a>
                <a 
                  href="https://wa.me/8801860358100" 
                  className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-all flex items-center shadow-xl shadow-green-100"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Info Grid */}
      <section id="personal" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Personal Information" 
            subtitle="Essential details providing a snapshot of my identity and background." 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PERSONAL_DETAILS.map((detail, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {detail.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{detail.label}</p>
                    <p className="text-lg font-bold text-slate-800">{detail.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Career Timeline */}
      <section id="timeline" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading title="Education" />
              <div className="space-y-8 relative">
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-100"></div>
                {EDUCATION.map((item, index) => (
                  <div key={index} className="relative pl-12">
                    <div className="absolute left-0 top-2 w-8 h-8 bg-blue-50 border-2 border-blue-600 rounded-full flex items-center justify-center z-10">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <span className="text-blue-600 font-bold text-sm mb-1 block">{item.year}</span>
                      <h4 className="text-xl font-bold text-slate-800 mb-1">{item.title}</h4>
                      <p className="text-slate-500 font-medium text-sm mb-3">{item.organization}</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading title="Career Journey" />
              <div className="space-y-8 relative">
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-100"></div>
                {CAREER.map((item, index) => (
                  <div key={index} className="relative pl-12">
                    <div className="absolute left-0 top-2 w-8 h-8 bg-blue-50 border-2 border-blue-600 rounded-full flex items-center justify-center z-10">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <span className="text-blue-600 font-bold text-sm mb-1 block">{item.year}</span>
                      <h4 className="text-xl font-bold text-slate-800 mb-1">{item.title}</h4>
                      <p className="text-slate-500 font-medium text-sm mb-3">{item.organization}</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family Background */}
      <section id="family" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading title="Family Background" subtitle="Strongly rooted in values and support from an intellectual and supportive family." />
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="px-8 py-5 text-sm font-semibold uppercase tracking-wider">Relation</th>
                    <th className="px-8 py-5 text-sm font-semibold uppercase tracking-wider">Full Name</th>
                    <th className="px-8 py-5 text-sm font-semibold uppercase tracking-wider">Profession</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FAMILY.map((member, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-5 font-bold text-blue-600">{member.relation}</td>
                      <td className="px-8 py-5 font-medium text-slate-800">{member.name}</td>
                      <td className="px-8 py-5 text-slate-600">{member.occupation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle & Hobbies */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading title="Lifestyle & Hobbies" />
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {HOBBIES.map((hobby, index) => (
              <span 
                key={index} 
                className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-transform hover:scale-105 cursor-default ${hobby.color}`}
              >
                {hobby.name}
              </span>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto no-print">
             <div className="p-6 bg-slate-50 rounded-2xl flex flex-col items-center">
                <CheckCircle2 className="text-blue-600 mb-2" />
                <span className="font-bold text-slate-800">Non-Smoker</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl flex flex-col items-center">
                <CheckCircle2 className="text-blue-600 mb-2" />
                <span className="font-bold text-slate-800">Balanced Lifestyle</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl flex flex-col items-center">
                <CheckCircle2 className="text-blue-600 mb-2" />
                <span className="font-bold text-slate-800">Nature Lover</span>
             </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section id="gallery" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading title="Photo Gallery" subtitle="A visual glimpse into my life and travel memories." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, index) => (
              <div key={index} className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200">
                <img 
                  src={img} 
                  alt={`Gallery ${index}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">View Full Image</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center items-center space-x-2 text-blue-400 mb-6">
            <Lock size={16} />
            <p className="text-sm font-medium">Detailed contact info is available upon request.</p>
          </div>
          <p className="text-slate-500 text-sm mb-4">
            &copy; {new Date().getFullYear()} Mahfujar Rahman. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );<title>Mahfuz Biodata</title>
};

export default App;
