import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/services', label: t('nav.services') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/about', label: t('nav.about') },
    { path: '/contact', label: t('nav.contact') }
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg header-curved' : 'bg-transparent'
      }`}>
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {(!isHomePage || isScrolled) && (
              <Link to="/" className="flex items-center space-x-3 transition-opacity duration-300 hover:opacity-80">
                <img 
                  src="/logo.png" 
                  alt="Cristina Peluqueros Logo" 
                  className="h-12 w-12 object-contain"
                />
                <span className="text-3xl text-primary-salon" style={{ fontFamily: "'Great Vibes', cursive", fontWeight: 400 }}>
                  Cristina {language === 'en' ? 'Hair Salon' : 'Peluqueros'}
                </span>
              </Link>
            )}
            {isHomePage && !isScrolled && (
              <div className="flex items-center space-x-3 opacity-0">
                <img 
                  src="/logo.png" 
                  alt="Cristina Peluqueros Logo" 
                  className="h-12 w-12 object-contain"
                />
                <span className="text-3xl" style={{ fontFamily: "'Great Vibes', cursive", fontWeight: 400 }}>
                  Cristina {language === 'en' ? 'Hair Salon' : 'Peluqueros'}
                </span>
              </div>
            )}

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-medium transition-colors hover:text-primary-salon ${
                    location.pathname === link.path
                      ? 'text-primary-salon'
                      : isScrolled ? 'text-gray-700' : 'text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className={`ml-2 ${!isScrolled && isHomePage ? 'text-white hover:text-white' : ''}`}
              >
                <Globe className="w-4 h-4 mr-2" />
                {language === 'es' ? 'EN' : 'ES'}
              </Button>
            </div>

            <button
              className={`md:hidden ${isScrolled || !isHomePage ? 'text-gray-700' : 'text-white'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white shadow-2xl animate-slide-in">
            <div className="flex flex-col h-full pt-20 px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-4 text-lg font-medium transition-colors border-b border-gray-100 ${
                    location.pathname === link.path
                      ? 'text-primary-salon'
                      : 'text-gray-700'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
                className="mt-6"
              >
                <Globe className="w-4 h-4 mr-2" />
                {language === 'es' ? 'English' : 'Español'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
