import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Instagram, Facebook, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gold-salon mb-4">Cristina Peluqueros</h3>
            <p className="text-gray-300 mb-4">
              {t('hero.tagline')}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contact.title')}</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <Phone className="w-5 h-5 mr-3 mt-1 text-gold-salon" />
                <a href="tel:910893669" className="text-gray-300 hover:text-gold-salon transition-colors">
                  910 89 36 69
                </a>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-1 text-gold-salon" />
                <p className="text-gray-300">
                  Pl. de Pablo Picasso, 6, local 4<br />
                  28523 Rivas-Vaciamadrid<br />
                  Madrid, España
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.follow')}</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/cristinapeluqueros"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-gold-salon p-3 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.facebook.com/criss.peluqueros/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-gold-salon p-3 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>© {currentYear} Cristina Peluqueros. {t('footer.rights')}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
