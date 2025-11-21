'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone, Mail } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'pricing' | 'vehicle' | 'policy';
}

const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'What documents do I need to rent a car?',
    answer:
      "You need a valid driver's license (held for at least 1 year), a credit card in the driver's name, and a valid ID or passport. International visitors may need an International Driving Permit depending on their country of origin.",
    category: 'booking',
  },
  {
    id: '2',
    question: 'What is the minimum age to rent a car?',
    answer:
      'The minimum age is 21 years old. Drivers aged 21-24 may be subject to a young driver surcharge and have restrictions on certain vehicle categories. Drivers must have held their license for at least 12 months.',
    category: 'policy',
  },
  {
    id: '3',
    question: 'Can I modify or cancel my reservation?',
    answer:
      'Yes, you can modify or cancel your reservation up to 24 hours before pickup without any fees. Changes made within 24 hours may incur charges. Premium bookings offer more flexible cancellation terms.',
    category: 'booking',
  },
  {
    id: '4',
    question: "What's included in the rental price?",
    answer:
      'Our rental prices include unlimited mileage, basic insurance coverage, 24/7 roadside assistance, and one additional driver. Fuel, tolls, and optional extras like GPS or child seats are charged separately.',
    category: 'pricing',
  },
  {
    id: '5',
    question: 'Do you offer one-way rentals?',
    answer:
      'Yes, we offer one-way rentals between most of our locations. A one-way fee may apply depending on the pickup and drop-off locations. Popular routes often have reduced or waived fees.',
    category: 'booking',
  },
  {
    id: '6',
    question: 'What happens if the car breaks down?',
    answer:
      "All our vehicles come with 24/7 roadside assistance. Simply call our emergency hotline and we'll arrange immediate help. If the vehicle cannot be repaired quickly, we'll provide a replacement car at no extra cost.",
    category: 'vehicle',
  },
  {
    id: '7',
    question: 'Are there any hidden fees?',
    answer:
      'No hidden fees! All mandatory charges are clearly displayed during booking. Optional extras like additional insurance, GPS, or fuel services are clearly itemized and only charged if selected.',
    category: 'pricing',
  },
  {
    id: '8',
    question: 'Can I add an additional driver?',
    answer:
      'Yes, you can add additional drivers during booking or at pickup. The first additional driver is included free. Each extra driver must meet our age and license requirements and be present during pickup.',
    category: 'policy',
  },
];

const categories = [
  { id: 'all', label: 'All Questions', icon: HelpCircle },
  { id: 'booking', label: 'Booking & Reservations', icon: MessageCircle },
  { id: 'pricing', label: 'Pricing & Fees', icon: Phone },
  { id: 'vehicle', label: 'Vehicle & Support', icon: Mail },
  { id: 'policy', label: 'Policies & Requirements', icon: HelpCircle },
];

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const filteredFAQs =
    activeCategory === 'all' ? faqData : faqData.filter(item => item.category === activeCategory);

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const expandAll = () => {
    setOpenItems(new Set(filteredFAQs.map(item => item.id)));
  };

  const collapseAll = () => {
    setOpenItems(new Set());
  };

  return (
    <section id="faq" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Frequently Asked Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Find answers to common questions about our car rental services. Can't find what you're
              looking for? Our support team is here to help.
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(category.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200
                    ${
                      activeCategory === category.id
                        ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                        : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground border-border'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{category.label}</span>
                </Button>
              );
            })}
          </div>

          {/* Expand/Collapse Controls */}
          <div className="flex justify-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={expandAll}
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronDown className="w-4 h-4 mr-2" />
              Expand All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={collapseAll}
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronUp className="w-4 h-4 mr-2" />
              Collapse All
            </Button>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((item, index) => {
              const isOpen = openItems.has(item.id);
              return (
                <Card
                  key={item.id}
                  className="overflow-hidden transition-all duration-300 hover:shadow-lg border-border bg-card"
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => toggleItem(item.id)}
                    className="w-full p-6 text-left justify-between hover:bg-accent/50 transition-colors duration-200"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
                        <span className="text-primary font-semibold text-sm">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-card-foreground leading-relaxed pr-4">
                        <span data-editable={`question-${item.id}`}>{item.question}</span>
                      </h3>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground transition-transform duration-200" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform duration-200" />
                      )}
                    </div>
                  </Button>

                  <div
                    className={`
                    overflow-hidden transition-all duration-300 ease-in-out
                    ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                  `}
                  >
                    <div className="px-6 pb-6">
                      <div className="ml-12 pt-2 border-l-2 border-primary/20 pl-6">
                        <p className="text-muted-foreground leading-relaxed">
                          <span data-editable={`answer-${item.id}`}>{item.answer}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-20 text-center">
          <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">
                <span data-editable="support-title">Still have questions?</span>
              </h3>
              <p className="text-muted-foreground">
                <span data-editable="support-description">
                  Our friendly support team is available 24/7 to help you with any questions or
                  concerns.
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Phone className="w-4 h-4 mr-2" />
                <span data-editable="phone-button">Call Support</span>
              </Button>
              <Button
                variant="outline"
                className="border-border hover:bg-accent hover:text-accent-foreground"
              >
                <Mail className="w-4 h-4 mr-2" />
                <span data-editable="email-button">Send Email</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
