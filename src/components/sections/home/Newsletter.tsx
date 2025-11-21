'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Mail, CheckCircle, MapPin, Car, Calendar } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubscribed(true);
    setIsLoading(false);
    setEmail('');
  };

  const benefits = [
    {
      icon: Car,
      title: 'Offres Exclusives',
      description: "Jusqu'à 30% de réduction sur nos véhicules premium",
    },
    {
      icon: MapPin,
      title: 'Destinations Tendance',
      description: 'Découvrez les meilleures routes et destinations',
    },
    {
      icon: Calendar,
      title: 'Réservations Prioritaires',
      description: 'Accès anticipé aux nouvelles voitures et créneaux',
    },
  ];

  return (
    <section
      id="newsletter"
      className="relative py-24 bg-gradient-to-br from-primary via-primary to-accent overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-foreground rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Side */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Mail className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">
                <span data-editable="badge">Newsletter Exclusive</span>
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              <span data-editable="title">Voyagez</span>{' '}
              <span className="bg-gradient-to-r from-accent-foreground to-primary-foreground bg-clip-text text-transparent">
                <span data-editable="titleAccent">Plus Loin</span>
              </span>
            </h2>

            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              <span data-editable="description">
                Recevez nos offres exclusives, conseils de voyage et nouveautés directement dans
                votre boîte mail. Rejoignez plus de 50 000 voyageurs passionnés.
              </span>
            </p>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-foreground/10 backdrop-blur-sm rounded-xl mb-3">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary-foreground mb-1">
                    <span data-editable={`benefit${index + 1}Title`}>{benefit.title}</span>
                  </h3>
                  <p className="text-sm text-primary-foreground/70">
                    <span data-editable={`benefit${index + 1}Description`}>
                      {benefit.description}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md bg-card/95 backdrop-blur-sm border-border/20 shadow-2xl">
              <div className="p-8">
                {!isSubscribed ? (
                  <>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
                        <Mail className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-card-foreground mb-2">
                        <span data-editable="formTitle">Restez Informé</span>
                      </h3>
                      <p className="text-muted-foreground">
                        <span data-editable="formDescription">
                          Inscrivez-vous pour recevoir nos meilleures offres
                        </span>
                      </p>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      data-form-id="6920141da8177e24151155e7"
                    >
                      <div>
                        <Input
                          type="email"
                          placeholder="votre@email.com"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          required
                          className="h-12 text-base bg-background border-input focus:border-primary focus:ring-primary"
                          disabled={isLoading}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base transition-all duration-200 transform hover:scale-[1.02]"
                        disabled={isLoading || !email}
                      >
                        {isLoading ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            <span data-editable="loadingText">Inscription...</span>
                          </div>
                        ) : (
                          <span data-editable="submitText">S'abonner Gratuitement</span>
                        )}
                      </Button>
                    </form>

                    <p className="text-xs text-muted-foreground text-center mt-4">
                      <span data-editable="disclaimer">
                        En vous inscrivant, vous acceptez de recevoir nos emails. Désabonnement
                        possible à tout moment.
                      </span>
                    </p>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-4">
                      <CheckCircle className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">
                      <span data-editable="successTitle">Merci !</span>
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      <span data-editable="successMessage">
                        Votre inscription a été confirmée. Vous recevrez bientôt nos meilleures
                        offres.
                      </span>
                    </p>
                    <Button
                      onClick={() => setIsSubscribed(false)}
                      variant="outline"
                      className="border-border hover:bg-accent hover:text-accent-foreground"
                    >
                      <span data-editable="newSubscription">Nouvelle inscription</span>
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-wrap items-center justify-center gap-8 text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">
                <span data-editable="trust1">50 000+ abonnés</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">
                <span data-editable="trust2">Pas de spam</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">
                <span data-editable="trust3">Désabonnement facile</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
