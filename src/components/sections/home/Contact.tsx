'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  pickupDate: string;
  returnDate: string;
  vehicleType: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    pickupDate: '',
    returnDate: '',
    vehicleType: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup date is required';
    if (!formData.returnDate) newErrors.returnDate = 'Return date is required';
    if (!formData.vehicleType) newErrors.vehicleType = 'Please select a vehicle type';

    // Date validation
    if (formData.pickupDate && formData.returnDate) {
      const pickup = new Date(formData.pickupDate);
      const returnDate = new Date(formData.returnDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (pickup < today) {
        newErrors.pickupDate = 'Pickup date cannot be in the past';
      }
      if (returnDate <= pickup) {
        newErrors.returnDate = 'Return date must be after pickup date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        pickupDate: '',
        returnDate: '',
        vehicleType: '',
        message: '',
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Office',
      details: ['123 Travel Avenue', 'Downtown District', 'New York, NY 10001'],
      color: 'text-blue-600',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543', '24/7 Emergency Line'],
      color: 'text-green-600',
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@rentacar.com', 'support@rentacar.com', 'bookings@rentacar.com'],
      color: 'text-purple-600',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: [
        'Mon - Fri: 8:00 AM - 8:00 PM',
        'Saturday: 9:00 AM - 6:00 PM',
        'Sunday: 10:00 AM - 4:00 PM',
      ],
      color: 'text-orange-600',
    },
  ];

  const vehicleTypes = [
    'Economy Car',
    'Compact Car',
    'Mid-size Car',
    'Full-size Car',
    'Luxury Car',
    'SUV',
    'Van/Minivan',
    'Electric Vehicle',
    'Convertible',
    'Truck',
  ];

  if (!mounted) return null;

  return (
    <section id="contact" className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            <span data-editable="title">Get in Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">
              Ready to hit the road? Contact us for the best car rental deals and exceptional
              service. We're here to make your journey unforgettable.
            </span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <Card className="bg-card border-border shadow-lg">
              <CardContent className="p-6 lg:p-8">
                <h3 className="text-2xl font-semibold text-card-foreground mb-6">
                  <span data-editable="formTitle">Book Your Rental</span>
                </h3>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-card-foreground mb-2">Thank You!</h4>
                    <p className="text-muted-foreground">
                      Your rental request has been submitted. We'll contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    data-form-id="692013f5a8177e24151155e4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-card-foreground">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`bg-background border-input ${errors.name ? 'border-destructive' : ''}`}
                          placeholder="Enter your full name"
                        />
                        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-card-foreground">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`bg-background border-input ${errors.email ? 'border-destructive' : ''}`}
                          placeholder="Enter your email"
                        />
                        {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-card-foreground">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`bg-background border-input ${errors.phone ? 'border-destructive' : ''}`}
                        placeholder="Enter your phone number"
                      />
                      {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="pickupDate" className="text-card-foreground">
                          Pickup Date *
                        </Label>
                        <Input
                          id="pickupDate"
                          name="pickupDate"
                          type="date"
                          value={formData.pickupDate}
                          onChange={handleInputChange}
                          className={`bg-background border-input ${errors.pickupDate ? 'border-destructive' : ''}`}
                        />
                        {errors.pickupDate && (
                          <p className="text-sm text-destructive">{errors.pickupDate}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="returnDate" className="text-card-foreground">
                          Return Date *
                        </Label>
                        <Input
                          id="returnDate"
                          name="returnDate"
                          type="date"
                          value={formData.returnDate}
                          onChange={handleInputChange}
                          className={`bg-background border-input ${errors.returnDate ? 'border-destructive' : ''}`}
                        />
                        {errors.returnDate && (
                          <p className="text-sm text-destructive">{errors.returnDate}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vehicleType" className="text-card-foreground">
                        Vehicle Type *
                      </Label>
                      <select
                        id="vehicleType"
                        name="vehicleType"
                        value={formData.vehicleType}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring ${errors.vehicleType ? 'border-destructive' : ''}`}
                      >
                        <option value="">Select a vehicle type</option>
                        {vehicleTypes.map(type => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.vehicleType && (
                        <p className="text-sm text-destructive">{errors.vehicleType}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-card-foreground">
                        Additional Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="bg-background border-input min-h-[120px]"
                        placeholder="Any special requirements or questions?"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Submitting...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Send className="w-4 h-4" />
                          Submit Request
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="order-1 lg:order-2">
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="relative h-64 lg:h-80 rounded-lg overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop"
                  alt="Office location map"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg">
                    <MapPin className="w-5 h-5 inline mr-2" />
                    <span data-editable="mapLabel">Our Location</span>
                  </div>
                </div>
              </div>

              {/* Contact Cards */}
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <Card
                      key={index}
                      className="bg-card border-border hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`p-2 rounded-lg bg-muted ${info.color}`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-card-foreground mb-2">
                              <span data-editable={`contactTitle${index}`}>{info.title}</span>
                            </h4>
                            <div className="space-y-1">
                              {info.details.map((detail, detailIndex) => (
                                <p key={detailIndex} className="text-sm text-muted-foreground">
                                  <span data-editable={`contactDetail${index}_${detailIndex}`}>
                                    {detail}
                                  </span>
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Quick Stats */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4">
                    <span data-editable="statsTitle">Why Choose Us?</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold mb-1">
                        <span data-editable="stat1">500+</span>
                      </div>
                      <div className="text-sm opacity-90">
                        <span data-editable="stat1Label">Vehicles</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold mb-1">
                        <span data-editable="stat2">24/7</span>
                      </div>
                      <div className="text-sm opacity-90">
                        <span data-editable="stat2Label">Support</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold mb-1">
                        <span data-editable="stat3">15+</span>
                      </div>
                      <div className="text-sm opacity-90">
                        <span data-editable="stat3Label">Locations</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
