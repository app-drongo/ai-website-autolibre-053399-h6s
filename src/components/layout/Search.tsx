'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Search, MapPin, Calendar, Clock, Users, Car, Filter, X } from 'lucide-react';

interface SearchFilters {
  location: string;
  pickupDate: string;
  returnDate: string;
  pickupTime: string;
  returnTime: string;
  passengers: string;
  carType: string;
}

interface PopularLocation {
  id: string;
  name: string;
  country: string;
  image: string;
}

export default function Search() {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00',
    passengers: '2',
    carType: 'all',
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const popularLocations: PopularLocation[] = [
    {
      id: '1',
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=300&fit=crop',
    },
    {
      id: '2',
      name: 'Nice',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=300&fit=crop',
    },
    {
      id: '3',
      name: 'Lyon',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1524396309943-e03f5249f002?w=400&h=300&fit=crop',
    },
    {
      id: '4',
      name: 'Marseille',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&h=300&fit=crop',
    },
  ];

  const carTypes = [
    { value: 'all', label: 'Tous les véhicules' },
    { value: 'economy', label: 'Économique' },
    { value: 'compact', label: 'Compacte' },
    { value: 'suv', label: 'SUV' },
    { value: 'luxury', label: 'Luxe' },
    { value: 'van', label: 'Utilitaire' },
  ];

  const handleInputChange = (field: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = async () => {
    setIsSearching(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSearching(false);
    console.log('Searching with filters:', filters);
  };

  const handleLocationSelect = (location: PopularLocation) => {
    handleInputChange('location', location.name);
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  useEffect(() => {
    if (!filters.pickupDate) {
      handleInputChange('pickupDate', getTodayDate());
    }
    if (!filters.returnDate) {
      handleInputChange('returnDate', getTomorrowDate());
    }
  }, []);

  return (
    <section id="search" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span data-editable="title">Trouvez votre véhicule idéal</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">
              Recherchez parmi notre flotte de véhicules premium et réservez en quelques clics
            </span>
          </p>
        </div>

        {/* Main Search Card */}
        <Card className="bg-card text-card-foreground shadow-2xl border-0 max-w-6xl mx-auto overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10">
            {/* Search Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {/* Location */}
              <div className="space-y-2">
                <Label
                  htmlFor="location"
                  className="text-sm font-medium text-foreground flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-primary" />
                  <span data-editable="locationLabel">Lieu de prise en charge</span>
                </Label>
                <div className="relative">
                  <Input
                    id="location"
                    type="text"
                    placeholder="Ville ou aéroport"
                    value={filters.location}
                    onChange={e => handleInputChange('location', e.target.value)}
                    onFocus={() => setFocusedField('location')}
                    onBlur={() => setTimeout(() => setFocusedField(null), 200)}
                    className={`bg-background border-input text-foreground placeholder:text-muted-foreground transition-all duration-200 ${
                      focusedField === 'location' ? 'ring-2 ring-primary border-primary' : ''
                    }`}
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
              </div>

              {/* Pickup Date */}
              <div className="space-y-2">
                <Label
                  htmlFor="pickupDate"
                  className="text-sm font-medium text-foreground flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-primary" />
                  <span data-editable="pickupDateLabel">Date de prise en charge</span>
                </Label>
                <Input
                  id="pickupDate"
                  type="date"
                  value={filters.pickupDate}
                  min={getTodayDate()}
                  onChange={e => handleInputChange('pickupDate', e.target.value)}
                  className="bg-background border-input text-foreground"
                />
              </div>

              {/* Return Date */}
              <div className="space-y-2">
                <Label
                  htmlFor="returnDate"
                  className="text-sm font-medium text-foreground flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-primary" />
                  <span data-editable="returnDateLabel">Date de retour</span>
                </Label>
                <Input
                  id="returnDate"
                  type="date"
                  value={filters.returnDate}
                  min={filters.pickupDate || getTodayDate()}
                  onChange={e => handleInputChange('returnDate', e.target.value)}
                  className="bg-background border-input text-foreground"
                />
              </div>

              {/* Passengers */}
              <div className="space-y-2">
                <Label
                  htmlFor="passengers"
                  className="text-sm font-medium text-foreground flex items-center gap-2"
                >
                  <Users className="w-4 h-4 text-primary" />
                  <span data-editable="passengersLabel">Passagers</span>
                </Label>
                <select
                  id="passengers"
                  value={filters.passengers}
                  onChange={e => handleInputChange('passengers', e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num.toString()}>
                      {num} {num === 1 ? 'passager' : 'passagers'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Advanced Filters Toggle */}
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-primary hover:text-primary-foreground hover:bg-primary/10 transition-all duration-200"
              >
                <Filter className="w-4 h-4 mr-2" />
                <span data-editable="advancedFiltersLabel">Filtres avancés</span>
                {showAdvanced ? <X className="w-4 h-4 ml-2" /> : <span className="ml-2">+</span>}
              </Button>
            </div>

            {/* Advanced Filters */}
            {showAdvanced && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 p-6 bg-muted/30 rounded-lg border border-border">
                {/* Pickup Time */}
                <div className="space-y-2">
                  <Label
                    htmlFor="pickupTime"
                    className="text-sm font-medium text-foreground flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4 text-primary" />
                    <span data-editable="pickupTimeLabel">Heure de prise en charge</span>
                  </Label>
                  <Input
                    id="pickupTime"
                    type="time"
                    value={filters.pickupTime}
                    onChange={e => handleInputChange('pickupTime', e.target.value)}
                    className="bg-background border-input text-foreground"
                  />
                </div>

                {/* Return Time */}
                <div className="space-y-2">
                  <Label
                    htmlFor="returnTime"
                    className="text-sm font-medium text-foreground flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4 text-primary" />
                    <span data-editable="returnTimeLabel">Heure de retour</span>
                  </Label>
                  <Input
                    id="returnTime"
                    type="time"
                    value={filters.returnTime}
                    onChange={e => handleInputChange('returnTime', e.target.value)}
                    className="bg-background border-input text-foreground"
                  />
                </div>

                {/* Car Type */}
                <div className="space-y-2">
                  <Label
                    htmlFor="carType"
                    className="text-sm font-medium text-foreground flex items-center gap-2"
                  >
                    <Car className="w-4 h-4 text-primary" />
                    <span data-editable="carTypeLabel">Type de véhicule</span>
                  </Label>
                  <select
                    id="carType"
                    value={filters.carType}
                    onChange={e => handleInputChange('carType', e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200"
                  >
                    {carTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Search Button */}
            <div className="flex justify-center">
              <Button
                onClick={handleSearch}
                disabled={
                  isSearching || !filters.location || !filters.pickupDate || !filters.returnDate
                }
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSearching ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-2"></div>
                    <span data-editable="searchingText">Recherche en cours...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    <span data-editable="searchButtonText">Rechercher des véhicules</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Popular Locations */}
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8">
            <span data-editable="popularLocationsTitle">Destinations populaires</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularLocations.map(location => (
              <Card
                key={location.id}
                className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                onClick={() => handleLocationSelect(location)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="text-xl font-bold">{location.name}</h4>
                    <p className="text-sm opacity-90">{location.country}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl sm:text-4xl font-bold text-primary">
              <span data-editable="stat1Number">500+</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat1Label">Véhicules disponibles</span>
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-3xl sm:text-4xl font-bold text-primary">
              <span data-editable="stat2Number">50+</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat2Label">Agences en France</span>
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-3xl sm:text-4xl font-bold text-primary">
              <span data-editable="stat3Number">24/7</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat3Label">Support client</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
