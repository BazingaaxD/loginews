import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Anchor, Truck, Plane, Cpu, BarChart3, Briefcase, Calendar, ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false); // Close menu on route change
  }, [location]);

  const navItems = [
    { name: 'News', path: '/', icon: Globe },
    { name: 'Market Data', path: '/market', icon: BarChart3 },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Careers', path: '/careers', icon: Briefcase },
    { name: 'Partners', path: '/partners', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-brand-900 text-slate-300 text-xs py-1 px-4 hidden md:flex justify-between items-center">
        <div className="flex space-x-4">
          <span>Running 24/7 Global Logistics Updates</span>
          <span className="text-brand-accent font-semibold">Breaking: Supply Chain Resilience Index up by 2.4%</span>
        </div>
        <div className="flex space-x-4">
          <span className="hover:text-white cursor-pointer">Subscribe (Free)</span>
          <span className="hover:text-white cursor-pointer">Login</span>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-md py-2' : 'bg-white py-4 shadow-sm'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-brand-600 p-2 rounded-lg text-white group-hover:bg-brand-900 transition-colors">
                <Anchor size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl leading-none text-brand-900 tracking-tight">LOGINEWS</span>
                <span className="text-[10px] font-bold tracking-widest text-brand-500 uppercase">Global Intelligence</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${location.pathname === item.path ? 'text-brand-600' : 'text-slate-600 hover:text-brand-900'}`}
                >
                  <item.icon size={16} />
                  <span>{item.name}</span>
                </Link>
              ))}
              <button className="bg-brand-accent hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5">
                Update Your Services
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-slate-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl">
            <div className="flex flex-col p-4 space-y-4">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path}
                  className="flex items-center space-x-3 text-slate-700 font-medium p-2 hover:bg-slate-50 rounded"
                >
                  <item.icon size={20} className="text-brand-500" />
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-100">
                <button className="w-full bg-brand-900 text-white py-3 rounded font-bold">
                  Advertiser Login
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-900 text-slate-400 py-12 border-t-4 border-brand-accent">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
             <div className="flex flex-col mb-4">
                <span className="font-display font-bold text-2xl leading-none text-white tracking-tight">LOGINEWS</span>
                <span className="text-[10px] font-bold tracking-widest text-brand-500 uppercase">Global Intelligence</span>
              </div>
            <p className="text-sm mb-4">
              The only 24/7 dedicated logistics e-news platform. Authentic information, vital statistics, and global networking at your fingertips.
            </p>
            <div className="flex space-x-4">
              <Globe size={20} className="hover:text-white cursor-pointer"/>
              <Truck size={20} className="hover:text-white cursor-pointer"/>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Sectors</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-brand-accent cursor-pointer">Air Freight</li>
              <li className="hover:text-brand-accent cursor-pointer">Marine & Shipping</li>
              <li className="hover:text-brand-accent cursor-pointer">Rail Transport</li>
              <li className="hover:text-brand-accent cursor-pointer">Supply Chain Tech</li>
            </ul>
          </div>

          <div>
             <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Services</h3>
             <ul className="space-y-2 text-sm">
              <li className="hover:text-brand-accent cursor-pointer">Post a Job</li>
              <li className="hover:text-brand-accent cursor-pointer">Advertise with Us</li>
              <li className="hover:text-brand-accent cursor-pointer">Event Calendar</li>
              <li className="hover:text-brand-accent cursor-pointer">Market Reports</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Newsletter</h3>
            <p className="text-xs mb-2">Daily vital stats directly to your desk.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-brand-800 text-white px-3 py-2 text-sm rounded-l w-full focus:outline-none focus:ring-1 focus:ring-brand-500" />
              <button className="bg-brand-accent text-white px-4 py-2 rounded-r font-bold text-sm hover:bg-orange-600">JOIN</button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-brand-800 text-center text-xs">
          © {new Date().getFullYear()} LogiNews Global. All rights reserved. Your Business Diary.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
