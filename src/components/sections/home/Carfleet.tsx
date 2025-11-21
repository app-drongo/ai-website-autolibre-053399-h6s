'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Car, Users, Fuel, Settings, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface Vehicle {
  id: string;
  name: string;
  category: string;
  image: string;
  pricePerDay: number;
  passengers: number;
  transmission: 'Manual' | 'Automatic';
  fuelType: string;
  rating: number;
  features: string[];
  popular?: boolean;
}

export default function Carfleet() {
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);

  const vehicles: Vehicle[] = [
    {
      id: '1',
      name: 'Toyota Corolla',
      category: 'economy',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
      pricePerDay: 35,
      passengers: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol',
      rating: 4.8,
      features: ['Air Conditioning', 'Bluetooth', 'USB Ports'],
      popular: true,
    },
    {
      id: '2',
      name: 'BMW X3',
      category: 'luxury',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      pricePerDay: 85,
      passengers: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol',
      rating: 4.9,
      features: ['Leather Seats', 'Navigation', 'Premium Sound', 'Sunroof'],
    },
    {
      id: '3',
      name: 'Ford Transit',
      category: 'van',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      pricePerDay: 65,
      passengers: 9,
      transmission: 'Manual',
      fuelType: 'Diesel',
      rating: 4.6,
      features: ['Large Cargo Space', 'GPS', 'Backup Camera'],
    },
    {
      id: '4',
      name: 'Tesla Model 3',
      category: 'electric',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
      pricePerDay: 95,
      passengers: 5,
      transmission: 'Automatic',
      fuelType: 'Electric',
      rating: 4.9,
      features: ['Autopilot', 'Supercharging', 'Premium Interior', 'Glass Roof'],
    },
    {
      id: '5',
      name: 'Honda Civic',
      category: 'compact',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
      pricePerDay: 42,
      passengers: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol',
      rating: 4.7,
      features: ['Fuel Efficient', 'Apple CarPlay', 'Safety Features'],
    },
    {
      id: '6',
      name: 'Mercedes E-Class',
      category: 'luxury',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
      pricePerDay: 120,
      passengers: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol',
      rating: 4.9,
      features: ['Massage Seats', 'Ambient Lighting', 'Premium Audio', 'Driver Assist'],
    },
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', count: vehicles.length },
    {
      id: 'economy',
      name: 'Economy',
      count: vehicles.filter(v => v.category === 'economy').length,
    },
    {
      id: 'compact',
      name: 'Compact',
      count: vehicles.filter(v => v.category === 'compact').length,
    },
    { id: 'luxury', name: 'Luxury', count: vehicles.filter(v => v.category === 'luxury').length },
    {
      id: 'electric',
      name: 'Electric',
      count: vehicles.filter(v => v.category === 'electric').length,
    },
    { id: 'van', name: 'Van', count: vehicles.filter(v => v.category === 'van').length },
  ];

  const filteredVehicles =
    selectedCategory === 'all'
      ? vehicles
      : vehicles.filter(vehicle => vehicle.category === selectedCategory);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % Math.ceil(filteredVehicles.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide(
      prev =>
        (prev - 1 + Math.ceil(filteredVehicles.length / 3)) % Math.ceil(filteredVehicles.length / 3)
    );
  };

  useEffect(() => {
    setCurrentSlide(0);
  }, [selectedCategory]);

  const handleBookNow = (vehicleId: string) => {
    navigate(`/booking?vehicle=${vehicleId}`);
  };

  return (
    <section id="car-fleet" className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <span data-editable="badge">Our Fleet</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Choose Your Perfect Ride</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">
              From fuel-efficient economy cars to luxurious premium vehicles, our diverse fleet
              ensures you'll find the perfect car for any journey.
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className="transition-all duration-300 hover:scale-105"
            >
              <span data-editable={`category-${category.id}`}>{category.name}</span>
              <Badge variant="secondary" className="ml-2 text-xs">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Vehicle Grid */}
        <div className="relative">
          {/* Desktop Grid */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8">
            {filteredVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} onBookNow={handleBookNow} />
            ))}
          </div>

          {/* Mobile/Tablet Carousel */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                disabled={filteredVehicles.length <= 1}
                className="shrink-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex-1 overflow-hidden mx-4">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`,
                    width: `${Math.ceil(filteredVehicles.length)}00%`,
                  }}
                >
                  {filteredVehicles.map(vehicle => (
                    <div key={vehicle.id} className="w-full px-2 shrink-0">
                      <VehicleCard vehicle={vehicle} onBookNow={handleBookNow} />
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                disabled={filteredVehicles.length <= 1}
                className="shrink-0"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Carousel Indicators */}
            {filteredVehicles.length > 1 && (
              <div className="flex justify-center space-x-2 mt-6">
                {Array.from({ length: filteredVehicles.length }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-primary w-8'
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-muted rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              <span data-editable="cta-title">Can't Find What You're Looking For?</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              <span data-editable="cta-description">
                Our team is here to help you find the perfect vehicle for your specific needs.
                Contact us for custom requirements or special requests.
              </span>
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <span data-editable="cta-button">Contact Our Team</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function VehicleCard({
  vehicle,
  onBookNow,
}: {
  vehicle: Vehicle;
  onBookNow: (id: string) => void;
}) {
  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
      <div className="relative overflow-hidden">
        {vehicle.popular && (
          <Badge className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground">
            <span data-editable="popular-badge">Popular</span>
          </Badge>
        )}
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-1">
              <span data-editable={`vehicle-name-${vehicle.id}`}>{vehicle.name}</span>
            </h3>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-muted-foreground">{vehicle.rating} rating</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">€{vehicle.pricePerDay}</div>
            <div className="text-sm text-muted-foreground">per day</div>
          </div>
        </div>

        {/* Vehicle Specs */}
        <div className="grid grid-cols-2 gap-4 mb-4 py-4 border-y border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{vehicle.passengers} passengers</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Settings className="h-4 w-4" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Fuel className="h-4 w-4" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Car className="h-4 w-4" />
            <span className="capitalize">{vehicle.category}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-1">
            {vehicle.features.slice(0, 3).map((feature, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {feature}
              </Badge>
            ))}
            {vehicle.features.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{vehicle.features.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              /* View details logic */
            }}
          >
            <span data-editable="view-details">View Details</span>
          </Button>
          <Button
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => onBookNow(vehicle.id)}
          >
            <span data-editable="book-now">Book Now</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
