import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { Target, Heart, Award, Users } from 'lucide-react';
import { useEffect } from 'react';

const About = () => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <Award className="w-12 h-12 text-gold-salon" />,
      title: 'Excelencia',
      description: 'Nos esforzamos por ofrecer servicios de la más alta calidad'
    },
    {
      icon: <Heart className="w-12 h-12 text-gold-salon" />,
      title: 'Pasión',
      description: 'Amamos lo que hacemos y se refleja en cada trabajo'
    },
    {
      icon: <Users className="w-12 h-12 text-gold-salon" />,
      title: 'Atención Personalizada',
      description: 'Cada cliente es único y merece un trato especial'
    },
    {
      icon: <Target className="w-12 h-12 text-gold-salon" />,
      title: 'Profesionalismo',
      description: 'Formación continua y técnicas actualizadas'
    }
  ];

  const teamImages = [
    'https://images.unsplash.com/photo-1759142016096-a9d1a5ebcc09',
    'https://images.unsplash.com/photo-1520336811552-42878b67d25f',
    'https://images.pexels.com/photos/7451207/pexels-photo-7451207.jpeg'
  ];

  const brands = [
    'L\'Oréal Professionnel',
    'Redken',
    'Schwarzkopf Professional',
    'Kérastase',
    'Wella Professionals'
  ];

  return (
    <div className="min-h-screen bg-cream-salon">
      <Header />

      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              {t('about.title')}
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                {t('about.story')}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {t('about.storyText')}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nuestro compromiso es hacer que cada visita sea una experiencia memorable, 
                donde te sientas valorado, mimado y transformado.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6"
                alt="Salon interior"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold-salon text-gray-900 p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-bold">15+</p>
                <p className="text-lg font-semibold">Años de Experiencia</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20 bg-white rounded-3xl p-12 shadow-lg">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1760862652442-e8ff7ebdd2f8"
                alt="Salon products"
                className="rounded-2xl shadow-xl w-full h-96 object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                {t('about.mission')}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t('about.missionText')}
              </p>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              {t('about.values')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="glass-card border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <CardContent className="p-8 text-center">
                    <div className="inline-block p-4 bg-cream-salon rounded-full mb-6">
                      {value.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Nuestro Equipo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamImages.map((image, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <img
                    src={image}
                    alt={`Team member ${index + 1}`}
                    className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 text-lg mt-8">
              Un equipo de profesionales apasionados por su trabajo
            </p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-lg">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Marcas que Utilizamos
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-cream-salon rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <p className="font-bold text-gray-800 text-lg">{brand}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
