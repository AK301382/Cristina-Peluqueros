import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { Phone, MapPin, Clock, Instagram, Facebook, Navigation } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/sonner';
import { toast } from 'sonner';
import { apiService } from '../utils/apiService';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('¡Mensaje enviado! Te contactaremos pronto.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Error al enviar el mensaje. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const scheduleData = [
    { day: t('contact.tuesday'), hours: '10:00 - 18:30' },
    { day: t('contact.friday'), hours: '10:30 - 18:30' },
    { day: t('contact.saturday'), hours: '09:30 - 13:30' },
    { day: t('contact.sunday'), hours: t('contact.closed') }
  ];

  return (
    <div className="min-h-screen bg-cream-salon">
      <Header />
      <Toaster position="top-center" richColors />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-gray-600">
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <Card className="glass-card border-0 mb-8">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-8">
                    {t('contact.formTitle')}
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        {t('contact.name')}
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border-2 border-gray-200 focus:border-primary-salon rounded-xl p-3"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        {t('contact.email')}
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border-2 border-gray-200 focus:border-primary-salon rounded-xl p-3"
                        placeholder="tu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        {t('contact.message')}
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full border-2 border-gray-200 focus:border-primary-salon rounded-xl p-3"
                        placeholder="Cuéntanos en qué podemos ayudarte..."
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary-salon hover:bg-primary-salon/90 text-white font-semibold py-6 rounded-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Enviando...' : t('contact.send')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="glass-card border-0">
                <CardContent className="p-8">
                  <div className="flex items-start mb-6">
                    <Phone className="w-6 h-6 text-gold-salon mr-4 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {t('contact.phone')}
                      </h3>
                      <a
                        href="tel:910893669"
                        className="text-lg text-primary-salon hover:text-primary-salon/80 font-semibold transition-colors"
                      >
                        910 89 36 69
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start mb-6">
                    <MapPin className="w-6 h-6 text-gold-salon mr-4 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {t('contact.address')}
                      </h3>
                      <p className="text-gray-600">
                        Pl. de Pablo Picasso, 6, local 4<br />
                        28523 Rivas-Vaciamadrid<br />
                        Madrid, España
                      </p>
                      <Button
                        variant="outline"
                        className="mt-4 border-primary-salon text-primary-salon hover:bg-primary-salon hover:text-white"
                        onClick={() => window.open('https://maps.app.goo.gl/Xj3m3VQJpjRtVPnA7', '_blank')}
                      >
                        <Navigation className="mr-2 h-4 w-4" />
                        {t('contact.getDirections')}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="w-6 h-6 text-gold-salon mr-4 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-4">
                        {t('contact.hours')}
                      </h3>
                      <div className="space-y-2">
                        {scheduleData.map((schedule, index) => (
                          <div key={index} className="flex justify-between">
                            <span className="text-gray-700 font-medium">{schedule.day}:</span>
                            <span className="text-gray-600">{schedule.hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    {t('contact.social')}
                  </h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.instagram.com/cristinapeluqueros"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-4 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center"
                    >
                      <Instagram className="w-6 h-6 mr-2" />
                      Instagram
                    </a>
                    <a
                      href="https://www.facebook.com/criss.peluqueros/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center"
                    >
                      <Facebook className="w-6 h-6 mr-2" />
                      Facebook
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3040.1234567890!2d-3.5234567890123!3d40.3456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDIwJzQ0LjQiTiAzwrAzMScyNC40Ilc!5e0!3m2!1sen!2ses!4v1234567890123!5m2!1sen!2ses"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Cristina Peluqueros Location"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
