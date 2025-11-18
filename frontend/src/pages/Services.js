import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Clock, Euro, Phone } from 'lucide-react';
import { useEffect } from 'react';

const Services = () => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceCategories = [
    {
      category: 'Servicios de Peinado',
      services: [
        {
          name: 'Corte de Cabello',
          duration: '45 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1647462741268-e5724e5886c0',
          description: 'Corte profesional adaptado a tu estilo y tipo de cabello'
        },
        {
          name: 'Peinado y Secado',
          duration: '30 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1647462741351-4e7a5e7317c7',
          description: 'Peinado profesional para cualquier ocasión'
        },
        {
          name: 'Peinado de Novia',
          duration: '90 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1647462742006-adc8b77b52d2',
          description: 'Peinado elegante para el día más especial'
        }
      ]
    },
    {
      category: 'Coloración',
      services: [
        {
          name: 'Tinte Completo',
          duration: '120 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1758315949140-1972ace0644e',
          description: 'Coloración completa con productos de alta calidad'
        },
        {
          name: 'Mechas / Balayage',
          duration: '150 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1761373564177-8505a38c91f2',
          description: 'Técnicas modernas de iluminación capilar'
        },
        {
          name: 'Tinte de Raíces',
          duration: '60 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f',
          description: 'Retoque de raíces para mantener tu color perfecto'
        }
      ]
    },
    {
      category: 'Tratamientos Capilares',
      services: [
        {
          name: 'Tratamiento de Keratina',
          duration: '180 min',
          price: '0',
          image: 'https://images.pexels.com/photos/7697646/pexels-photo-7697646.jpeg',
          description: 'Alisado y nutrición profunda con keratina'
        },
        {
          name: 'Hidratación Profunda',
          duration: '45 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1520336811552-42878b67d25f',
          description: 'Tratamiento hidratante para cabello dañado'
        },
        {
          name: 'Reconstrucción Capilar',
          duration: '60 min',
          price: '0',
          image: 'https://images.pexels.com/photos/3993124/pexels-photo-3993124.jpeg',
          description: 'Reparación intensiva del cabello'
        }
      ]
    },
    {
      category: 'Maquillaje',
      services: [
        {
          name: 'Maquillaje de Día',
          duration: '30 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9',
          description: 'Maquillaje natural para el día a día'
        },
        {
          name: 'Maquillaje de Noche',
          duration: '45 min',
          price: '0',
          image: 'https://images.pexels.com/photos/7451207/pexels-photo-7451207.jpeg',
          description: 'Maquillaje elegante para eventos'
        },
        {
          name: 'Maquillaje de Novia',
          duration: '90 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1759142016096-a9d1a5ebcc09',
          description: 'Maquillaje completo para tu día especial'
        }
      ]
    },
    {
      category: 'Cejas y Pestañas',
      services: [
        {
          name: 'Diseño de Cejas',
          duration: '20 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b',
          description: 'Perfilado y diseño profesional de cejas'
        },
        {
          name: 'Tinte de Cejas',
          duration: '15 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b',
          description: 'Tintura profesional de cejas'
        },
        {
          name: 'Extensiones de Pestañas',
          duration: '90 min',
          price: '0',
          image: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b',
          description: 'Pestañas voluminosas y naturales'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-cream-salon">
      <Header />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              {t('services.title')}
            </h1>
            <p className="text-xl text-gray-600">
              {t('services.subtitle')}
            </p>
          </div>

          {serviceCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                {category.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.services.map((service, index) => (
                  <Card
                    key={index}
                    className="glass-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {service.name}
                        </h3>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center text-gray-700">
                          <Clock className="w-5 h-5 mr-2 text-primary-salon" />
                          <span className="font-medium">{service.duration}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <Euro className="w-5 h-5 mr-1 text-gold-salon" />
                          <span className="font-bold text-xl">{service.price}</span>
                        </div>
                      </div>
                      <Button
                        className="w-full bg-primary-salon hover:bg-primary-salon/90 text-white"
                        onClick={() => window.location.href = 'tel:910893669'}
                      >
                        <Phone className="mr-2 h-4 w-4" />
                        {t('services.bookNow')}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
