import React, { useState, useEffect, useMemo, memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Phone, Sparkles, Award, Heart, Star, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const Home = () => {
  const { t } = useLanguage();
  const [contactIconVisible, setContactIconVisible] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setContactIconVisible(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const services = [
    {
      title: t('services.haircuts'),
      image: 'https://images.unsplash.com/photo-1647462741268-e5724e5886c0',
      description: 'Cortes modernos y peinados elegantes para cada ocasión'
    },
    {
      title: t('services.coloring'),
      image: 'https://images.unsplash.com/photo-1647462741351-4e7a5e7317c7',
      description: 'Coloración profesional con las mejores técnicas'
    },
    {
      title: t('services.treatments'),
      image: 'https://images.unsplash.com/photo-1647462742006-adc8b77b52d2',
      description: 'Tratamientos de keratina y recuperación capilar'
    },
    {
      title: t('services.makeup'),
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9',
      description: 'Maquillaje profesional para eventos especiales'
    },
    {
      title: t('services.brows'),
      image: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b',
      description: 'Diseño y tratamiento de cejas y pestañas'
    },
    {
      title: 'Extensiones de Cabello',
      image: 'https://images.unsplash.com/photo-1520336811552-42878b67d25f',
      description: 'Extensiones naturales de alta calidad'
    }
  ];

  const testimonials = useMemo(() => [
    { name: 'María García', text: 'Increíble experiencia. El equipo es muy profesional y el resultado superó mis expectativas.', rating: 5 },
    { name: 'Laura Martínez', text: 'El mejor salón de Rivas. Siempre salgo encantada con mi nuevo look.', rating: 5 },
    { name: 'Ana Rodríguez', text: 'Ambiente acogedor y atención personalizada. Totalmente recomendable.', rating: 5 },
    { name: 'Carmen López', text: 'Excelente servicio. La coloración quedó perfecta.', rating: 4 },
    { name: 'Isabel Fernández', text: 'Muy profesionales. Me encantó el trato recibido.', rating: 5 },
    { name: 'Rosa Sánchez', text: 'Gran experiencia, aunque tuve que esperar un poco.', rating: 4 },
    { name: 'Patricia Gómez', text: 'El maquillaje de novia fue espectacular. Muy recomendado.', rating: 5 },
    { name: 'Elena Ruiz', text: 'Buena atención y resultados profesionales.', rating: 4 },
    { name: 'Beatriz Torres', text: 'Mi salón favorito en Madrid. Nunca me decepciona.', rating: 5 },
    { name: 'Cristina Díaz', text: 'Productos de calidad y personal muy amable.', rating: 5 },
    { name: 'Sofía Moreno', text: 'El tratamiento de keratina dejó mi cabello perfecto.', rating: 5 },
    { name: 'Lucía Jiménez', text: 'Muy buen servicio, precio razonable.', rating: 4 },
    { name: 'Marta Álvarez', text: 'Las mechas quedaron hermosas. Volveré sin duda.', rating: 5 },
    { name: 'Raquel Romero', text: 'Profesionales expertos. Buen ambiente.', rating: 4 },
    { name: 'Paula Navarro', text: 'Excelente corte y peinado. Me encantó el resultado.', rating: 5 },
    { name: 'Silvia Castro', text: 'Servicio de cejas impecable.', rating: 5 },
    { name: 'Mónica Gil', text: 'Muy buena experiencia aunque a veces está lleno.', rating: 4 },
    { name: 'Pilar Vargas', text: 'El mejor salón donde he estado. Totalmente profesional.', rating: 5 }
  ], []);

  const whyUsItems = useMemo(() => [
    {
      icon: <Award className="w-12 h-12 text-gold-salon" />,
      title: t('whyUs.expert'),
      description: t('whyUs.expertDesc')
    },
    {
      icon: <Sparkles className="w-12 h-12 text-gold-salon" />,
      title: t('whyUs.products'),
      description: t('whyUs.productsDesc')
    },
    {
      icon: <Heart className="w-12 h-12 text-gold-salon" />,
      title: t('whyUs.atmosphere'),
      description: t('whyUs.atmosphereDesc')
    }
  ], [t]);

  return (
    <div className="min-h-screen bg-cream-salon overflow-x-hidden">
      <Header />

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6)',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            {t('hero.title')}
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-gray-100 font-light">
            {t('hero.tagline')}
          </p>
          <Button
            size="lg"
            className="bg-gold-salon hover:bg-gold-salon/90 text-gray-900 font-semibold px-8 py-6 text-lg rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
            onClick={() => window.location.href = 'tel:910893669'}
          >
            <Phone className="mr-2 h-5 w-5" />
            {t('hero.cta')}
          </Button>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              {t('services.title')}
            </h2>
            <p className="text-xl text-gray-600">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="glass-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Button
                    variant="outline"
                    className="w-full border-primary-salon text-primary-salon hover:bg-primary-salon hover:text-white transition-colors"
                    onClick={() => window.location.href = 'tel:910893669'}
                  >
                    {t('services.bookNow')}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button
                size="lg"
                className="bg-primary-salon hover:bg-primary-salon/90 text-white font-semibold px-8 py-6 rounded-full"
              >
                Ver Todos los Servicios
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            {t('whyUs.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyUsItems.map((item, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-block p-4 bg-cream-salon rounded-full mb-6">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            {t('testimonials.title')}
          </h2>
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                    <Card className="glass-card border-0">
                      <CardContent className="p-12 text-center">
                        <div className="flex justify-center mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-6 h-6 ${
                                i < testimonial.rating 
                                  ? 'fill-gold-salon text-gold-salon' 
                                  : 'fill-gray-300 text-gray-300'
                              }`} 
                            />
                          ))}
                        </div>
                        <p className="text-xl text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                        <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={scrollPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-100 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-primary-salon" />
            </button>
            <button
              onClick={scrollNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-100 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-primary-salon" />
            </button>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === selectedIndex
                      ? 'w-8 h-2 bg-primary-salon'
                      : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <a
        href="tel:910893669"
        className={`fixed bottom-8 right-8 z-50 bg-primary-salon hover:bg-primary-salon/90 p-4 rounded-full shadow-2xl transition-all duration-1000 ${
          contactIconVisible ? 'opacity-100' : 'opacity-30'
        }`}
      >
        <Phone className="h-6 w-6 text-white" />
      </a>

      <Footer />
    </div>
  );
};

export default Home;
