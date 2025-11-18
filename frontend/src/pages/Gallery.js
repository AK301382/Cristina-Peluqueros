import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Instagram } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1758315949140-1972ace0644e',
      category: 'beforeAfter',
      alt: 'Hair transformation'
    },
    {
      url: 'https://images.unsplash.com/photo-1761373564177-8505a38c91f2',
      category: 'beforeAfter',
      alt: 'Color transformation'
    },
    {
      url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f',
      category: 'beforeAfter',
      alt: 'Styling transformation'
    },
    {
      url: 'https://images.pexels.com/photos/7697646/pexels-photo-7697646.jpeg',
      category: 'beforeAfter',
      alt: 'Treatment results'
    },
    {
      url: 'https://images.unsplash.com/photo-1647462741268-e5724e5886c0',
      category: 'salon',
      alt: 'Haircut service'
    },
    {
      url: 'https://images.unsplash.com/photo-1647462741351-4e7a5e7317c7',
      category: 'salon',
      alt: 'Styling service'
    },
    {
      url: 'https://images.unsplash.com/photo-1647462742006-adc8b77b52d2',
      category: 'salon',
      alt: 'Professional service'
    },
    {
      url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9',
      category: 'events',
      alt: 'Makeup service'
    },
    {
      url: 'https://images.pexels.com/photos/7451207/pexels-photo-7451207.jpeg',
      category: 'events',
      alt: 'Event makeup'
    },
    {
      url: 'https://images.unsplash.com/photo-1759142016096-a9d1a5ebcc09',
      category: 'bridal',
      alt: 'Bridal makeup'
    },
    {
      url: 'https://images.unsplash.com/photo-1520336811552-42878b67d25f',
      category: 'salon',
      alt: 'Salon atmosphere'
    },
    {
      url: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b',
      category: 'facial',
      alt: 'Brow and lash services'
    },
    {
      url: 'https://images.pexels.com/photos/3993124/pexels-photo-3993124.jpeg',
      category: 'salon',
      alt: 'Professional services'
    },
    {
      url: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6',
      category: 'salon',
      alt: 'Salon interior'
    },
    {
      url: 'https://images.unsplash.com/photo-1760862652442-e8ff7ebdd2f8',
      category: 'salon',
      alt: 'Salon products'
    }
  ];

  const filterImages = (category) => {
    if (category === 'all') return galleryImages;
    return galleryImages.filter(img => img.category === category);
  };

  return (
    <div className="min-h-screen bg-cream-salon">
      <Header />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              {t('gallery.title')}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t('gallery.subtitle')}
            </p>
            
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-6 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
              onClick={() => window.open('https://www.instagram.com/cristinapeluqueros', '_blank')}
            >
              <Instagram className="mr-2 h-6 w-6" />
              {t('gallery.viewOnInstagram')}
            </Button>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-12 bg-white/50 backdrop-blur-sm p-2 rounded-2xl">
              <TabsTrigger value="all" className="rounded-xl">{t('gallery.all')}</TabsTrigger>
              <TabsTrigger value="beforeAfter" className="rounded-xl">{t('gallery.beforeAfter')}</TabsTrigger>
              <TabsTrigger value="bridal" className="rounded-xl">{t('gallery.bridal')}</TabsTrigger>
              <TabsTrigger value="events" className="rounded-xl">{t('gallery.events')}</TabsTrigger>
              <TabsTrigger value="facial" className="rounded-xl">{t('gallery.facial')}</TabsTrigger>
              <TabsTrigger value="salon" className="rounded-xl">{t('gallery.salon')}</TabsTrigger>
            </TabsList>

            {['all', 'beforeAfter', 'bridal', 'events', 'facial', 'salon'].map((category) => (
              <TabsContent key={category} value={category} className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filterImages(category).map((image, index) => (
                    <div
                      key={index}
                      className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
                      onClick={() => setSelectedImage(image.url)}
                    >
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-semibold text-lg">{image.alt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="text-center mt-16">
            <p className="text-gray-600 text-lg mb-6">
              ¿Quieres ver más de nuestro trabajo?
            </p>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-salon text-primary-salon hover:bg-primary-salon hover:text-white font-semibold px-8 py-6 rounded-full"
              onClick={() => window.open('https://www.instagram.com/cristinapeluqueros', '_blank')}
            >
              <Instagram className="mr-2 h-5 w-5" />
              Síguenos en Instagram
            </Button>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <img
              src={selectedImage}
              alt="Gallery"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
            <button
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;
