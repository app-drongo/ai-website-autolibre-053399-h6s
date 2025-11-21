'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, Quote, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  carRented: string;
  tripType: string;
  verified: boolean;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sophie Martin',
      location: 'Paris, France',
      rating: 5,
      comment:
        "Service exceptionnel ! La voiture était impeccable et le processus de location très simple. L'équipe était très professionnelle et à l'écoute. Je recommande vivement pour vos voyages d'affaires.",
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      carRented: 'BMW Série 3',
      tripType: "Voyage d'affaires",
      verified: true,
    },
    {
      id: 2,
      name: 'Marc Dubois',
      location: 'Lyon, France',
      rating: 5,
      comment:
        'Parfait pour nos vacances en famille ! Véhicule spacieux, confortable et en excellent état. Le service client est remarquable, très réactif et arrangeant. Une expérience sans stress du début à la fin.',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      carRented: 'Renault Espace',
      tripType: 'Vacances famille',
      verified: true,
    },
    {
      id: 3,
      name: 'Emma Rousseau',
      location: 'Nice, France',
      rating: 5,
      comment:
        "Une expérience formidable ! La voiture de sport était un rêve à conduire sur la Côte d'Azur. Personnel très accueillant et processus de réservation ultra-rapide. Je reviendrai certainement !",
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      carRented: 'Porsche 911',
      tripType: 'Weekend romantique',
      verified: true,
    },
    {
      id: 4,
      name: 'Thomas Leroy',
      location: 'Marseille, France',
      rating: 5,
      comment:
        "Service irréprochable pour mon déplacement professionnel. Voiture haut de gamme, ponctualité parfaite et tarifs compétitifs. L'application mobile facilite énormément la gestion de la location.",
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      carRented: 'Mercedes Classe E',
      tripType: 'Déplacement pro',
      verified: true,
    },
    {
      id: 5,
      name: 'Julie Moreau',
      location: 'Bordeaux, France',
      rating: 5,
      comment:
        "Excellent choix pour explorer la région ! Voiture économique mais très confortable. L'équipe nous a donné d'excellents conseils pour notre road trip. Service client au top, je recommande à 100% !",
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      carRented: 'Peugeot 308',
      tripType: 'Road trip',
      verified: true,
    },
  ];

  const visibleTestimonials = 3;
  const maxIndex = testimonials.length - visibleTestimonials;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, maxIndex]);

  const nextSlide = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Quote className="w-4 h-4" />
            <span data-editable="badge">Témoignages clients</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="title">Ce que disent nos</span>
            <br />
            <span data-editable="titleAccent" className="text-primary">
              clients satisfaits
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">
              Découvrez les expériences authentiques de nos clients qui nous font confiance pour
              leurs déplacements professionnels et personnels
            </span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            className="rounded-full w-10 h-10 p-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={toggleAutoPlay}
            className="rounded-full w-10 h-10 p-0"
          >
            {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            className="rounded-full w-10 h-10 p-0"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleTestimonials)}%)`,
                width: `${(testimonials.length * 100) / visibleTestimonials}%`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="px-3"
                  style={{ width: `${100 / testimonials.length}%` }}
                  onMouseEnter={() => setHoveredCard(testimonial.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <Card
                    className={`h-full transition-all duration-300 ${
                      hoveredCard === testimonial.id
                        ? 'shadow-2xl scale-105 border-primary/20'
                        : 'shadow-lg hover:shadow-xl'
                    }`}
                  >
                    <CardContent className="p-8">
                      {/* Quote Icon */}
                      <div className="mb-6">
                        <Quote className="w-8 h-8 text-primary/30" />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-4">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Comment */}
                      <blockquote className="text-foreground text-lg leading-relaxed mb-8 font-medium">
                        "{testimonial.comment}"
                      </blockquote>

                      {/* Trip Details */}
                      <div className="bg-muted/50 rounded-lg p-4 mb-6">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Véhicule:</span>
                            <p className="font-medium text-foreground">{testimonial.carRented}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Type de voyage:</span>
                            <p className="font-medium text-foreground">{testimonial.tripType}</p>
                          </div>
                        </div>
                      </div>

                      {/* Author */}
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {testimonial.name
                              .split(' ')
                              .map(n => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                            {testimonial.verified && (
                              <div
                                className="w-2 h-2 bg-green-500 rounded-full"
                                title="Client vérifié"
                              />
                            )}
                          </div>
                          <p className="text-muted-foreground text-sm">{testimonial.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? 'bg-primary scale-125'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              <span data-editable="stat1">98%</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat1Label">Clients satisfaits</span>
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              <span data-editable="stat2">15k+</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat2Label">Locations réalisées</span>
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              <span data-editable="stat3">4.9/5</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat3Label">Note moyenne</span>
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              <span data-editable="stat4">24/7</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat4Label">Support client</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
