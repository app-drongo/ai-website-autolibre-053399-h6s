'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChevronDown, MapPin, Calendar, Users, Star, Play } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const heroImages = [
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '500+', label: 'Premium Vehicles' },
    { number: '100+', label: 'Locations Worldwide' },
    { number: '4.9', label: 'Customer Rating', icon: Star },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToFlotte = () => {
    const flotteSection = document.getElementById('flotte');
    if (flotteSection) {
      flotteSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Hero background ${index + 1}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/20" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Main Hero Content */}
        <div className="flex flex-1 items-center">
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Left Column - Text Content */}
              <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-6">
                  <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    <MapPin className="mr-2 h-4 w-4" />
                    <span data-editable="badge">Premium Car Rental Service</span>
                  </div>

                  <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                    <span data-editable="title">Drive Your Dreams</span>
                    <br />
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      <span data-editable="subtitle">Anywhere, Anytime</span>
                    </span>
                  </h1>

                  <p className="text-lg text-muted-foreground sm:text-xl">
                    <span data-editable="description">
                      Experience luxury and freedom with our premium fleet of vehicles. From city
                      adventures to cross-country journeys, we've got the perfect ride for every
                      occasion.
                    </span>
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold"
                    onClick={scrollToFlotte}
                  >
                    <Calendar className="mr-2 h-5 w-5" />
                    <span data-editable="cta-primary">Book Now</span>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="border-border bg-background/80 text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold backdrop-blur-sm"
                    onClick={() => setIsVideoPlaying(true)}
                  >
                    <Play className="mr-2 h-5 w-5" />
                    <span data-editable="cta-secondary">Watch Demo</span>
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6 pt-8 sm:grid-cols-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <span className="text-2xl font-bold text-foreground sm:text-3xl">
                          {stat.number}
                        </span>
                        {stat.icon && <stat.icon className="h-5 w-5 text-primary" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Feature Cards */}
              <div className="flex items-center justify-center lg:justify-end">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
                  <Card className="bg-card/80 p-6 backdrop-blur-sm border-border">
                    <div className="flex items-start space-x-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground">
                          <span data-editable="feature1-title">Global Coverage</span>
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable="feature1-desc">100+ locations worldwide</span>
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="bg-card/80 p-6 backdrop-blur-sm border-border">
                    <div className="flex items-start space-x-4">
                      <div className="rounded-lg bg-accent/10 p-3">
                        <Users className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground">
                          <span data-editable="feature2-title">24/7 Support</span>
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable="feature2-desc">Round-the-clock assistance</span>
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="bg-card/80 p-6 backdrop-blur-sm border-border sm:col-span-2 lg:col-span-1">
                    <div className="flex items-start space-x-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <Star className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground">
                          <span data-editable="feature3-title">Premium Fleet</span>
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable="feature3-desc">
                            Luxury vehicles, maintained to perfection
                          </span>
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center pb-8">
          <button
            onClick={scrollToFlotte}
            className="group flex flex-col items-center space-y-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Scroll to fleet section"
          >
            <span className="text-sm font-medium">
              <span data-editable="scroll-text">Explore Our Fleet</span>
            </span>
            <ChevronDown className="h-5 w-5 animate-bounce group-hover:text-primary" />
          </button>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 space-x-2 lg:left-8 lg:translate-x-0">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-2 w-8 rounded-full transition-all duration-300 ${
              index === currentImageIndex ? 'bg-primary' : 'bg-background/50 hover:bg-background/70'
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>

      {/* Video Modal Placeholder */}
      {isVideoPlaying && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          onClick={() => setIsVideoPlaying(false)}
        >
          <Card className="relative max-w-4xl mx-4 bg-card border-border">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Video player would be here</p>
            </div>
          </Card>
        </div>
      )}
    </section>
  );
}
