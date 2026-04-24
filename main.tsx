import { useState, useEffect } from 'react';
import { useLanguage } from '../App';
import { Phone, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const HeroSlider = () => {
  const { lang, t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const phoneNumber = '+971507245242';
  const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&q=80',
      title: t('hero.slide1.title'),
      description: t('hero.slide1.desc'),
      gradient: 'from-blue-900/90 via-blue-800/70 to-transparent'
    },
    {
      image: 'https://images.unsplash.com/photo-1595341595379-96e2225875c8?w=1920&q=80',
      title: t('hero.slide2.title'),
      description: t('hero.slide2.desc'),
      gradient: 'from-green-900/90 via-green-800/70 to-transparent'
    },
    {
      image: 'https://images.unsplash.com/photo-1519003300449-424ad0405076?w=1920&q=80',
      title: t('hero.slide3.title'),
      description: t('hero.slide3.desc'),
      gradient: 'from-purple-900/90 via-purple-800/70 to-transparent'
    },
    {
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
      title: t('hero.slide4.title'),
      description: t('hero.slide4.desc'),
      gradient: 'from-orange-900/90 via-orange-800/70 to-transparent'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${slide.image}')` }}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
          </div>
        </div>
      ))}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition-all group"
        aria-label="Previous slide"
      >
        <ChevronLeft className={`w-6 h-6 text-white group-hover:scale-110 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition-all group"
        aria-label="Next slide"
      >
        <ChevronRight className={`w-6 h-6 text-white group-hover:scale-110 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
      </button>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className={`max-w-3xl ${lang === 'ar' ? 'mr-auto' : 'ml-0'}`}>
          {/* Slide Indicators */}
          <div className="flex gap-2 mb-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-12 bg-white'
                    : 'w-4 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Badge */}
          <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 ${
            lang === 'ar' ? 'ml-auto' : ''
          }`}>
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white text-sm font-medium">
              {lang === 'en' ? 'Available 24/7 Across UAE' : 'متاح على مدار الساعة في جميع الإمارات'}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {slides[currentSlide].title}
          </h1>

          {/* Description */}
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            {slides[currentSlide].description}
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-wrap gap-4 ${lang === 'ar' ? 'justify-start' : 'justify-start'}`}>
            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl hover:shadow-2xl hover:shadow-blue-500/25 group"
            >
              <Phone size={22} className="group-hover:animate-bounce" />
              <span>{t('hero.cta')}</span>
              <span className="bg-white/20 px-2 py-0.5 rounded text-sm">{phoneNumber}</span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl hover:shadow-2xl hover:shadow-green-500/25 group"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>{t('hero.whatsapp')}</span>
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '24/7', label: lang === 'en' ? 'Availability' : 'التوفر' },
              { value: '30+', label: lang === 'en' ? 'Min Response' : 'دقيقة للاستجابة' },
              { value: '10K+', label: lang === 'en' ? 'Vehicles Recovered' : 'مركبة تم إنقاذها' },
              { value: '7', label: lang === 'en' ? 'Emirates Covered' : 'إمارات مغطاة' },
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;