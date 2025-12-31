
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../constants';
import { Language } from '../types';
import { Home, LogIn, Info, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

interface Props {
  language: Language;
  setLanguage: (l: Language) => void;
}

const LandingPage: React.FC<Props> = ({ language, setLanguage }) => {
  const aboutRef = useRef<HTMLDivElement>(null);

  const t = {
    welcome: language === 'bn' ? 'স্বাগতম' : 'Welcome',
    home: language === 'bn' ? 'হোম' : 'Home',
    login: language === 'bn' ? 'কাস্টমার লগ ইন' : 'Customer Log in',
    about: language === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us',
    description: language === 'bn' ? 'আপনার নিত্যপ্রয়োজনীয় সকল মুদি পণ্যের পাইকারি ও খুচরা নির্ভরযোগ্য প্রতিষ্ঠান।' : 'Your reliable wholesale and retail store for all daily grocery needs.',
    aboutDetails: language === 'bn' ? 
      'মেসার্স মাস্টার ট্রেডার্স একটি নির্ভরযোগ্য মুদি পণ্যের প্রতিষ্ঠান। আমরা দীর্ঘ সময় ধরে অত্যন্ত সততা ও নিষ্ঠার সাথে উন্নতমানের চাউল, ডাল, তৈল এবং অন্যান্য মুদি মালামাল সরবরাহ করে আসছি।' : 
      'M/S Master Traders is a reliable grocery store. For a long time, we have been providing high-quality rice, lentils, oil, and other grocery items with honesty and dedication.',
    qualityService: language === 'bn' ? 'সেরা গুণমান নিশ্চিত করা' : 'Ensuring Best Quality',
    trustedBusiness: language === 'bn' ? 'বিশ্বস্ত প্রতিষ্ঠান' : 'Trusted Business',
    timelyDelivery: language === 'bn' ? 'দ্রুত ডেলিভারি' : 'Fast Delivery'
  };

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold">{APP_CONFIG.businessName[language]}</h1>
            <p className="text-sm italic">{APP_CONFIG.owner[language]}</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
              className="px-3 py-1 bg-white text-green-600 rounded-full font-bold text-sm shadow-sm active:scale-95 transition-transform"
            >
              {language === 'bn' ? 'English' : 'বাংলা'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center text-center">
        <div className="mb-8 w-full max-w-4xl">
           <img 
            src="https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=1200&h=450&auto=format&fit=crop" 
            alt="Rice, Grains and Lentils" 
            className="rounded-3xl shadow-2xl w-full h-48 md:h-80 object-cover border-4 border-green-50" 
           />
        </div>
        
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl md:text-5xl font-black text-green-700 mb-4 tracking-tight">{t.welcome}</h2>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-20">
          <Link to="/" className="flex flex-col items-center p-8 bg-white border-2 border-green-50 rounded-[2rem] hover:bg-green-50 transition-all shadow-sm hover:shadow-md group active:scale-95">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
              <Home className="w-8 h-8 text-green-600" />
            </div>
            <span className="text-xl font-black text-green-800 uppercase tracking-wider">{t.home}</span>
          </Link>
          <Link to="/login" className="flex flex-col items-center p-8 bg-green-600 rounded-[2rem] transition-all shadow-xl shadow-green-100 hover:bg-green-700 group active:scale-95">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <span className="text-xl font-black text-white uppercase tracking-wider">{t.login}</span>
          </Link>
          <button onClick={scrollToAbout} className="flex flex-col items-center p-8 bg-white border-2 border-green-50 rounded-[2rem] hover:bg-green-50 transition-all shadow-sm hover:shadow-md group active:scale-95 cursor-pointer">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 group-hover:-rotate-12 transition-transform">
              <Info className="w-8 h-8 text-green-600" />
            </div>
            <span className="text-xl font-black text-green-800 uppercase tracking-wider">{t.about}</span>
          </button>
        </div>

        {/* About Us Detailed Section */}
        <div ref={aboutRef} className="w-full max-w-4xl bg-slate-50 rounded-[3rem] p-8 md:p-12 text-left mb-16 scroll-mt-24">
           <div className="flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1 space-y-6">
                <div className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-xs font-black uppercase tracking-widest">{t.about}</div>
                <h2 className="text-3xl font-black text-slate-800 tracking-tight">{APP_CONFIG.businessName[language]}</h2>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {t.aboutDetails}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-700 font-bold"><CheckCircle2 className="w-5 h-5 text-green-500" /> {t.qualityService}</div>
                  <div className="flex items-center gap-3 text-slate-700 font-bold"><CheckCircle2 className="w-5 h-5 text-green-500" /> {t.trustedBusiness}</div>
                  <div className="flex items-center gap-3 text-slate-700 font-bold"><CheckCircle2 className="w-5 h-5 text-green-500" /> {t.timelyDelivery}</div>
                </div>
             </div>
             <div className="w-full md:w-1/3 aspect-square rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&h=600&auto=format&fit=crop" 
                  alt="Shop Interior" 
                  className="w-full h-full object-cover"
                />
             </div>
           </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 bg-green-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">Contact Us</div>
            <h3 className="text-2xl font-black">{APP_CONFIG.businessName[language]}</h3>
            <div className="space-y-3 text-slate-400 font-medium">
              <p className="flex items-center justify-center md:justify-start gap-3">
                <MapPin className="w-5 h-5 text-green-500" /> {APP_CONFIG.address[language]}
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3">
                <Phone className="w-5 h-5 text-green-500" /> {APP_CONFIG.contact}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end justify-center space-y-4">
            <div className="flex gap-4">
              <div className="p-3 bg-white/5 rounded-2xl"><Mail className="w-6 h-6 text-slate-400" /></div>
              <div className="p-3 bg-white/5 rounded-2xl"><Phone className="w-6 h-6 text-slate-400" /></div>
            </div>
            <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">© 2025 M/S Master Traders Hub</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
