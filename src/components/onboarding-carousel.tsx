import { useState, useRef, TouchEvent } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { LogIn } from 'lucide-react';
import logoMempawah from 'figma:asset/e2021791cb2f98c468acb557adfead7faa925868.png';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2NDE2NDI3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'APAM',
    subtitle: 'RSUD XYZ',
    description: 'Kesembuhan Anda Merupakan Tekat dan Kebahagiaan Kami',
    showLogo: true,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1633488781325-d36e6818d0c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZG9jdG9yJTIwcGF0aWVudHxlbnwxfHx8fDE3NjQxNDE3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Dapatkan informasi tentang layanan, tarif, ketersediaan kamar dan jadwal dokter',
    showLogo: false,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1563198797-31e0a0dc15c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMHJlZ2lzdHJhdGlvbiUyMGRlc2t8ZW58MXx8fHwxNzY0MTk2MzYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Anda sibuk? Atau malas antri? Silahkan lakukan pendaftaran mandiri klinik rawat jalan',
    showLogo: false,
  },
];

interface OnboardingCarouselProps {
  onMasuk: () => void;
  onPanduan: () => void;
  onAdminAccess?: () => void;
}

export function OnboardingCarousel({ onMasuk, onPanduan, onAdminAccess }: OnboardingCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleLogoClick = () => {
    const newCount = logoClickCount + 1;
    setLogoClickCount(newCount);
    
    if (newCount === 5) {
      if (onAdminAccess) {
        onAdminAccess();
      }
      setLogoClickCount(0); // Reset counter
    }
    
    // Reset counter after 2 seconds of inactivity
    setTimeout(() => {
      setLogoClickCount(0);
    }, 2000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      prevSlide();
    }
  };

  return (
    <div 
      className="relative h-screen w-full max-w-md mx-auto overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-out ${
              index === currentSlide 
                ? 'translate-x-0' 
                : index < currentSlide 
                ? '-translate-x-full' 
                : 'translate-x-full'
            }`}
          >
            {/* Background Image with Green Overlay */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src={slide.image}
                alt={`Slide ${slide.id}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-green-400/95 via-green-500/95 to-green-600/90"></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-between px-8 py-12">
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                {slide.showLogo && (
                  <div className="mb-8">
                    <div className="w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                      {/* Logo Kabupaten Mempawah */}
                      <img 
                        src={logoMempawah} 
                        alt="Logo Kabupaten Mempawah" 
                        className="w-40 h-40 drop-shadow-2xl"
                        onClick={handleLogoClick}
                      />
                    </div>
                    <h1 className="text-white text-6xl mb-4 tracking-widest">
                      {slide.title}
                    </h1>
                    <p className="text-white text-xl mb-4">
                      {slide.subtitle}
                    </p>
                  </div>
                )}
                <p className="text-white text-2xl leading-relaxed max-w-sm px-4">
                  {slide.description}
                </p>
              </div>

              {/* Pagination Dots */}
              <div className="flex items-center gap-3 mb-10">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      index === currentSlide
                        ? 'w-8 bg-white'
                        : 'w-2.5 bg-white/50'
                    }`}
                  />
                ))}
              </div>

              {/* Buttons - Ditampilkan di semua slide */}
              <div className="w-full space-y-4">
                <button
                  onClick={onMasuk}
                  className="w-full bg-white text-green-700 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors shadow-lg"
                >
                  <LogIn className="w-6 h-6" />
                  <span>MASUK</span>
                </button>
                <button
                  onClick={onPanduan}
                  className="w-full bg-white/90 text-green-700 py-4 rounded-xl hover:bg-white transition-colors shadow-lg"
                >
                  PANDUAN
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}