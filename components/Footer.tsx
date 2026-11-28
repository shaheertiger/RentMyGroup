
import React from 'react';
import { Users, Facebook, Twitter, Instagram, Linkedin, ArrowRight, MousePointerClick, Sparkles } from 'lucide-react';
import { Role } from '../types';

interface FooterProps {
  onOpenModal?: (role: Role) => void;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal, onNavigate }) => {
  const currentYear = new Date().getFullYear();
  const GUIDE_PATH = '/how-to-make-money-from-facebook-groups-2026';

  return (
    <footer className="bg-slate-50 pt-24 pb-32 md:pb-16 border-t border-slate-200 overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Featured Guide Section - Visual Style inspired by user's provided image */}
        <div className="mb-20">
           <div 
             className="bg-indigo-600 rounded-[4rem] p-8 md:p-12 border-[12px] md:border-[20px] border-indigo-500/30 shadow-2xl shadow-indigo-600/20 cursor-pointer group transition-all hover:scale-[1.01] active:scale-[0.99]"
             onClick={() => onNavigate(GUIDE_PATH)}
           >
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-full text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">
                       <Sparkles size={12} /> Featured Strategy
                    </div>
                    <h3 className="text-2xl md:text-4xl font-display font-black text-slate-900 tracking-tight leading-tight">
                       How to Make Money From Facebook Groups in 2026 <span className="text-indigo-600">(Without Killing Trust)</span>
                    </h3>
                 </div>
                 <div className="shrink-0">
                    <div className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg group-hover:translate-x-2 transition-transform duration-300">
                       <ArrowRight size={32} />
                    </div>
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-4 space-y-8">
            <a href="/" className="flex items-center gap-2 cursor-pointer group" onClick={(e) => { e.preventDefault(); onNavigate('/'); }}>
              <div className="bg-indigo-600 rounded-lg p-1.5 shadow-indigo-500/20 shadow-lg group-hover:scale-110 transition-transform duration-200">
                <Users size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 font-display">
                RentMy<span className="text-indigo-600">Group</span>
              </span>
            </a>
            
            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-sm">
              The world's first verified marketplace for community group advertising. We help local businesses reach neighbors through trusted community leaders.
            </p>

            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Join the Waitlist</h4>
              <div className="relative max-w-sm">
                <button 
                  onClick={() => onOpenModal?.('advertiser')}
                  className="w-full h-14 bg-white border border-slate-200 rounded-2xl px-5 text-sm font-bold text-slate-700 flex items-center justify-between hover:border-indigo-500 transition-all shadow-sm group"
                >
                  Get Early Access
                  <ArrowRight size={18} className="text-indigo-600 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Guides and templates for people who run groups.</p>
            </div>
          </div>

          <div className="lg:col-span-2 lg:ml-auto">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Explore</h4>
            <ul className="space-y-4">
              <li>
                <a href="/blog" onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Blog
                </a>
              </li>
              {[['/templates', 'Group Templates'], ['/how-to', 'How-To Guides'], ['/guides', 'Guides']].map(([href, label]) => (
                <li key={href}>
                  <a href={href} onClick={(e) => { e.preventDefault(); onNavigate(href); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                    <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <button onClick={() => onOpenModal?.('advertiser')} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  For Advertisers
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal?.('admin')} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  For Group Admins
                </button>
              </li>
              <li>
                <a href={GUIDE_PATH} onClick={(e) => { e.preventDefault(); onNavigate(GUIDE_PATH); }} className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Monetization Guide
                </a>
              </li>
              <li>
                <a href="/facebook-group-advertising" onClick={(e) => { e.preventDefault(); onNavigate('/facebook-group-advertising'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Facebook Group Ads
                </a>
              </li>
              <li>
                <a href="/whatsapp-group-advertising" onClick={(e) => { e.preventDefault(); onNavigate('/whatsapp-group-advertising'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  WhatsApp Group Ads
                </a>
              </li>
              <li>
                <a href="/monetize-facebook-group" onClick={(e) => { e.preventDefault(); onNavigate('/monetize-facebook-group'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Monetize Facebook Group
                </a>
              </li>
              <li>
                <a href="/monetize-whatsapp-group" onClick={(e) => { e.preventDefault(); onNavigate('/monetize-whatsapp-group'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Monetize WhatsApp Group
                </a>
              </li>
              <li>
                <a href="/group-advertising-marketplace" onClick={(e) => { e.preventDefault(); onNavigate('/group-advertising-marketplace'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Group Ad Marketplace
                </a>
              </li>
              <li>
                <a href="/advertise-in-online-communities" onClick={(e) => { e.preventDefault(); onNavigate('/advertise-in-online-communities'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group text-left">
                  <MousePointerClick size={14} className="shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  Advertise in Communities
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Free templates</h4>
            <ul className="space-y-3">
              <li><a href="/templates/whatsapp-group-description" onClick={(e) => { e.preventDefault(); onNavigate('/templates/whatsapp-group-description'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">WhatsApp group descriptions</a></li>
              <li><a href="/templates/whatsapp-group-welcome-message" onClick={(e) => { e.preventDefault(); onNavigate('/templates/whatsapp-group-welcome-message'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">WhatsApp welcome messages</a></li>
              <li><a href="/templates/whatsapp-group-rules" onClick={(e) => { e.preventDefault(); onNavigate('/templates/whatsapp-group-rules'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">WhatsApp group rules</a></li>
              <li><a href="/templates/facebook-group-description" onClick={(e) => { e.preventDefault(); onNavigate('/templates/facebook-group-description'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Facebook group descriptions</a></li>
              <li><a href="/templates" onClick={(e) => { e.preventDefault(); onNavigate('/templates'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">All group templates</a></li>
              <li><a href="/how-to" onClick={(e) => { e.preventDefault(); onNavigate('/how-to'); }} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Group how-to guides</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Social</h4>
            <div className="grid grid-cols-4 gap-3">
              {[
                { icon: <Facebook size={18} />, label: 'FB' },
                { icon: <Twitter size={18} />, label: 'X' },
                { icon: <Instagram size={18} />, label: 'IG' },
                { icon: <Linkedin size={18} />, label: 'IN' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="flex items-center justify-center p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <div className="mt-8">
              <a href="mailto:support@rentmygroup.com" className="text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors underline underline-offset-4">
                support@rentmygroup.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
              <span className="text-sm font-bold text-slate-900">
                &copy; {currentYear} RentMyGroup Inc.
              </span>
              <div className="flex gap-6">
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">Toronto, Canada</span>
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-300">|</span>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">Back to Top</button>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-[11px] font-bold text-slate-500 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              All Systems Operational
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
