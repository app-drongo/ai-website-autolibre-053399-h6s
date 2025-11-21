'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Car } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Notre Flotte', href: '#car-fleet' },
    { label: 'Contact', href: '#contact' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Car className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold text-foreground">
                <span data-editable="brand-name">AutoRent</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href)}
                  className="text-foreground hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-lg transition-all duration-200 font-medium"
                >
                  <span data-editable={`nav-item-${index}`}>{item.label}</span>
                </Button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex">
              <Button
                onClick={() => handleNavClick('#contact')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-semibold transition-all duration-200 shadow-sm"
              >
                <span data-editable="cta-button">Réserver Maintenant</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:bg-accent hover:text-accent-foreground p-2"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div
            className={`lg:hidden transition-all duration-300 ease-in-out ${
              isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0 overflow-hidden'
            }`}
          >
            <div className="bg-card/95 backdrop-blur-sm rounded-lg border border-border mt-2 p-4 shadow-lg">
              <div className="flex flex-col space-y-2">
                {navigationItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    onClick={() => handleNavClick(item.href)}
                    className="text-card-foreground hover:bg-accent hover:text-accent-foreground justify-start px-4 py-3 rounded-lg transition-all duration-200 font-medium"
                  >
                    <span data-editable={`mobile-nav-item-${index}`}>{item.label}</span>
                  </Button>
                ))}
                <div className="pt-2 mt-2 border-t border-border">
                  <Button
                    onClick={() => handleNavClick('#contact')}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-lg font-semibold transition-all duration-200"
                  >
                    <span data-editable="mobile-cta-button">Réserver Maintenant</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
