'use client';

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Car, Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ platform: string; url: string; icon: React.ComponentType<any> }>;
}

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerData: FooterData = {
    company: [
      { label: 'À propos', route: '#about' },
      { label: 'Notre flotte', route: '#flotte' },
    ],
    legal: [
      { label: 'Conditions générales', route: '#terms' },
      { label: 'Politique de confidentialité', route: '#privacy' },
    ],
    social: [
      { platform: 'Facebook', url: 'https://facebook.com', icon: Facebook },
      { platform: 'Twitter', url: 'https://twitter.com', icon: Twitter },
      { platform: 'Instagram', url: 'https://instagram.com', icon: Instagram },
    ],
  };

  const currentYear = new Date().getFullYear();

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Car className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-foreground" data-editable="brandName">
                AutoRent
              </span>
            </div>
            <p
              className="text-muted-foreground mb-6 leading-relaxed"
              data-editable="brandDescription"
            >
              Votre partenaire de confiance pour la location de véhicules. Découvrez notre flotte
              moderne et profitez d'un service exceptionnel.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">123 Avenue des Champs, 75008 Paris</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">contact@autorent.fr</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6" data-editable="companyTitle">
              Entreprise
            </h3>
            <ul className="space-y-4">
              {footerData.company.map((item, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => navigate(item.route)}
                  >
                    <span data-editable={`companyLink${index}`}>{item.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6" data-editable="legalTitle">
              Légal
            </h3>
            <ul className="space-y-4">
              {footerData.legal.map((item, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => navigate(item.route)}
                  >
                    <span data-editable={`legalLink${index}`}>{item.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6" data-editable="newsletterTitle">
              Restez connecté
            </h3>
            <p className="text-muted-foreground text-sm mb-4" data-editable="newsletterDescription">
              Recevez nos dernières offres et actualités
            </p>

            {/* Newsletter Signup */}
            <div className="flex flex-col sm:flex-row gap-2 mb-6">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                S'abonner
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {footerData.social.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 border-border hover:bg-accent hover:text-accent-foreground transition-colors"
                    onClick={() => window.open(social.url, '_blank')}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span className="sr-only">{social.platform}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span data-editable="copyright">© {currentYear} AutoRent. Tous droits réservés.</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Button
              variant="ghost"
              className="h-auto p-0 text-muted-foreground hover:text-primary transition-colors"
              onClick={() => navigate('#terms')}
            >
              Mentions légales
            </Button>
            <Button
              variant="ghost"
              className="h-auto p-0 text-muted-foreground hover:text-primary transition-colors"
              onClick={() => navigate('#cookies')}
            >
              Cookies
            </Button>
            <Button
              variant="ghost"
              className="h-auto p-0 text-muted-foreground hover:text-primary transition-colors"
              onClick={() => navigate('#sitemap')}
            >
              Plan du site
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
