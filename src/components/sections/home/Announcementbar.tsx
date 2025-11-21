'use client';

import React, { useState, useEffect } from 'react';
import { X, Car, Percent, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

export default function Announcementbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentOffer, setCurrentOffer] = useState(0);
  const navigate = useSmartNavigation();

  const offers = [
    {
      icon: <Percent className="w-4 h-4" />,
      text: 'Offre spéciale été : -25% sur toutes les locations de plus de 7 jours',
      cta: 'Réserver maintenant',
      action: () => navigate('/booking'),
    },
    {
      icon: <Car className="w-4 h-4" />,
      text: 'Nouvelle flotte disponible : Véhicules électriques et hybrides',
      cta: 'Découvrir',
      action: () => navigate('/fleet'),
    },
    {
      icon: <Clock className="w-4 h-4" />,
      text: 'Service 24h/24 : Assistance routière incluse dans toutes nos offres',
      cta: 'En savoir plus',
      action: () => navigate('/services'),
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffer(prev => (prev + 1) % offers.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [offers.length]);

  if (!isVisible) return null;

  const currentOfferData = offers[currentOffer];

  return (
    <section
      id="announcement-bar"
      className="relative bg-primary text-primary-foreground py-3 px-4 overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[gradient_8s_ease-in-out_infinite]" />

      {/* Content container */}
      <div className="relative max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left side - Icon and text */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Animated icon */}
          <div className="flex-shrink-0 p-1.5 bg-primary-foreground/10 rounded-full backdrop-blur-sm">
            <div className="transition-transform duration-500 ease-in-out transform">
              {currentOfferData.icon}
            </div>
          </div>

          {/* Announcement text with slide animation */}
          <div className="relative overflow-hidden flex-1">
            <div
              className="transition-transform duration-500 ease-in-out"
              style={{ transform: `translateY(${currentOffer * -100}%)` }}
            >
              {offers.map((offer, index) => (
                <p
                  key={index}
                  className="text-sm md:text-base font-medium whitespace-nowrap md:whitespace-normal py-2"
                >
                  <span data-editable={`announcement-text-${index}`}>{offer.text}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Center - Progress indicators (hidden on mobile) */}
        <div className="hidden sm:flex items-center gap-2 mx-4">
          {offers.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentOffer(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentOffer
                  ? 'bg-primary-foreground scale-125'
                  : 'bg-primary-foreground/40 hover:bg-primary-foreground/60'
              }`}
              aria-label={`Voir l'offre ${index + 1}`}
            />
          ))}
        </div>

        {/* Right side - CTA and close button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* CTA Button */}
          <Button
            onClick={currentOfferData.action}
            variant="secondary"
            size="sm"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-medium text-xs md:text-sm px-3 md:px-4 py-1.5 h-auto transition-all duration-200 hover:scale-105"
          >
            <span data-editable={`cta-text-${currentOffer}`}>{currentOfferData.cta}</span>
          </Button>

          {/* Close button */}
          <Button
            onClick={() => setIsVisible(false)}
            variant="ghost"
            size="sm"
            className="text-primary-foreground hover:bg-primary-foreground/10 p-1.5 h-auto transition-all duration-200 hover:rotate-90"
            aria-label="Fermer l'annonce"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bottom progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-foreground/20">
        <div
          className="h-full bg-primary-foreground transition-all duration-300 ease-linear"
          style={{
            width: `${((currentOffer + 1) / offers.length) * 100}%`,
            animation: 'progress 5s linear infinite',
          }}
        />
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes progress {
          0% {
            transform: scaleX(0);
          }
          100% {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
}
