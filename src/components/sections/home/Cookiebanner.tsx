'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Cookie, Shield, Settings, X, Check } from 'lucide-react';

export default function Cookiebanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    // Check if user has already made a choice
    if (typeof window !== 'undefined') {
      const cookieConsent = localStorage.getItem('cookie-consent');
      if (!cookieConsent) {
        // Show banner after a short delay for better UX
        const timer = setTimeout(() => setIsVisible(true), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleAcceptAll = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'cookie-consent',
        JSON.stringify({
          necessary: true,
          analytics: true,
          marketing: true,
          functional: true,
          timestamp: new Date().toISOString(),
        })
      );
    }
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'cookie-consent',
        JSON.stringify({
          necessary: true,
          analytics: false,
          marketing: false,
          functional: false,
          timestamp: new Date().toISOString(),
        })
      );
    }
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'cookie-consent',
        JSON.stringify({
          ...preferences,
          timestamp: new Date().toISOString(),
        })
      );
    }
    setIsVisible(false);
  };

  const handlePreferenceChange = (key: keyof typeof preferences) => {
    if (key === 'necessary') return; // Necessary cookies cannot be disabled
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!isVisible) return null;

  return (
    <section
      id="cookie-banner"
      className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-background/80 backdrop-blur-sm"
    >
      <Card className="w-full max-w-2xl bg-card text-card-foreground border-border shadow-2xl animate-in slide-in-from-bottom-4 duration-500">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Cookie className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  <span data-editable="title">We Value Your Privacy</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="subtitle">Enhance your car rental experience</span>
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="h-8 w-8 p-0 hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Main Content */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span data-editable="description">
                We use cookies to personalize your car rental experience, analyze website traffic,
                and provide relevant travel recommendations. Your data helps us improve our services
                and find you the perfect vehicle for your journey.
              </span>
            </p>

            {/* Cookie Preferences (shown when details are expanded) */}
            {showDetails && (
              <div className="space-y-3 p-4 bg-muted/30 rounded-lg border border-border/50">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Cookie Preferences</span>
                </div>

                {[
                  {
                    key: 'necessary' as const,
                    title: 'Necessary Cookies',
                    description: 'Essential for booking, payments, and core website functionality',
                    required: true,
                  },
                  {
                    key: 'functional' as const,
                    title: 'Functional Cookies',
                    description: 'Remember your preferences and enhance your user experience',
                    required: false,
                  },
                  {
                    key: 'analytics' as const,
                    title: 'Analytics Cookies',
                    description: 'Help us understand how you use our site to improve our services',
                    required: false,
                  },
                  {
                    key: 'marketing' as const,
                    title: 'Marketing Cookies',
                    description: 'Show you relevant travel deals and personalized recommendations',
                    required: false,
                  },
                ].map(cookie => (
                  <div key={cookie.key} className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{cookie.title}</span>
                        {cookie.required && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{cookie.description}</p>
                    </div>
                    <button
                      onClick={() => handlePreferenceChange(cookie.key)}
                      disabled={cookie.required}
                      className={`
                        relative inline-flex h-5 w-9 items-center rounded-full transition-colors
                        ${preferences[cookie.key] ? 'bg-primary' : 'bg-muted-foreground/20'}
                        ${cookie.required ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      <span
                        className={`
                          inline-block h-3 w-3 transform rounded-full bg-background transition-transform
                          ${preferences[cookie.key] ? 'translate-x-5' : 'translate-x-1'}
                        `}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="flex gap-2 flex-1">
                <Button
                  onClick={handleAcceptAll}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Check className="h-4 w-4 mr-2" />
                  <span data-editable="acceptButton">Accept All</span>
                </Button>
                <Button
                  onClick={handleRejectAll}
                  variant="outline"
                  className="flex-1 border-border hover:bg-muted"
                >
                  <span data-editable="rejectButton">Reject All</span>
                </Button>
              </div>

              <div className="flex gap-2">
                {showDetails ? (
                  <Button
                    onClick={handleSavePreferences}
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    <span data-editable="saveButton">Save Preferences</span>
                  </Button>
                ) : null}

                <Button
                  onClick={() => setShowDetails(!showDetails)}
                  variant="ghost"
                  size="sm"
                  className="hover:bg-muted"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  <span data-editable="customizeButton">{showDetails ? 'Hide' : 'Customize'}</span>
                </Button>
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground border-t border-border/50">
              <a href="/privacy" className="hover:text-foreground transition-colors underline">
                <span data-editable="privacyLink">Privacy Policy</span>
              </a>
              <a href="/cookies" className="hover:text-foreground transition-colors underline">
                <span data-editable="cookieLink">Cookie Policy</span>
              </a>
              <a href="/terms" className="hover:text-foreground transition-colors underline">
                <span data-editable="termsLink">Terms of Service</span>
              </a>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
