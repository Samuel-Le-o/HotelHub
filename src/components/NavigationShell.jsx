import React, { useContext, useState } from 'react';
import { HotelContext } from '../context/HotelContext';
import { Compass, Calendar, ShieldCheck, User, Menu, X, PhoneCall } from 'lucide-react';

export default function NavigationShell({ children }) {
  const { activeTab, setActiveTab } = useContext(HotelContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const routeManifest = [
    { id: 'home', title: 'The Estate' },
    { id: 'rooms', title: 'Suites & Sanctuaries' },
    { id: 'booking', title: 'Reserve Access' },
    { id: 'dining', title: 'Culinary Lounges' },
    { id: 'portal', title: 'Guest Portfolio' },
    { id: 'admin', title: 'Admin' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-royal-cream text-royal-navy">
      
      {/* Global Luxury Header Asset */}
      <header className="fixed top-0 left-0 w-full bg-royal-navy/95 backdrop-blur-md border-b border-royal-gold/20 z-50 px-4 md:px-8 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Signature Typeface Frame */}
          <div onClick={() => setActiveTab('home')} className="cursor-pointer text-left group">
            <h1 className="font-serif text-lg md:text-xl tracking-[0.3em] font-bold text-white group-hover:text-royal-gold transition-colors">
              ROYAL HAVEN
            </h1>
            <span className="text-[9px] tracking-[0.5em] font-medium text-royal-gold uppercase block mt-0.5">
              HOTEL & SUITES
            </span>
          </div>

          {/* Inline Desktop Route Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] uppercase text-white/70">
            {routeManifest.map(route => (
              <button
                key={route.id}
                onClick={() => setActiveTab(route.id)}
                className={`hover:text-royal-gold transition-colors relative py-1 cursor-pointer ${activeTab === route.id ? 'text-royal-gold font-black' : ''}`}
              >
                {route.title}
                {activeTab === route.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-royal-gold" />
                )}
              </button>
            ))}
          </nav>

          {/* Quick Support Tray */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('booking')}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-royal-gold text-royal-navy text-[10px] font-bold tracking-widest uppercase rounded-xs hover:bg-white hover:text-royal-navy transition-all duration-300 shadow-md cursor-pointer"
            >
              <Calendar size={12} />
              Book Directly
            </button>
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-royal-gold cursor-pointer"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-royal-navy/60 backdrop-blur-xs z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-72 bg-royal-navy h-full p-6 pt-24 flex flex-col gap-4 shadow-2xl" onClick={e => e.stopPropagation()}>
            {routeManifest.map(route => (
              <button
                key={route.id}
                onClick={() => {
                  setActiveTab(route.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-xs font-bold uppercase tracking-widest p-3 rounded-xs transition-all ${
                  activeTab === route.id ? 'bg-royal-gold text-royal-navy' : 'text-white/80 hover:bg-royal-navy-light'
                }`}
              >
                {route.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mount Dynamic Sub-views */}
      <main className="flex-1 pt-24 pb-20 max-w-7xl w-full mx-auto px-4 md:px-8">
        {children}
      </main>

      {/* Institutional Footer Segment */}
      <footer className="bg-royal-navy text-white border-t border-royal-gold/30 py-12 px-4 text-center mt-auto">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="font-serif text-lg tracking-widest uppercase text-royal-gold">ROYAL HAVEN PRIVILEGED LUXURY NETWORKS</p>
          <p className="text-xs text-white/60 max-w-xl mx-auto leading-relaxed">
            Architectural distinction paired with intuitive service. Serving world sovereigns, global corporate directorates, and connoisseurs of bespoke residential leisure.
          </p>
          <div className="h-[1px] w-24 bg-royal-gold/40 mx-auto my-4" />
          <p className="text-[10px] uppercase font-mono tracking-widest text-white/40">
            © 2026 ROYAL HAVEN GLOBAL HOSPITALS INC. • SECURE PRIVATE CLEARING TERMINAL
          </p>
        </div>
      </footer>
    </div>
  );
}