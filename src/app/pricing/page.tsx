'use client';

import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check, Zap } from 'lucide-react';
import { PRICING_TIERS, SUBSCRIPTION_CREDITS } from '@/lib/utils';
import { Plan } from '@prisma/client';

const PLANS = [
  {
    plan: Plan.STARTER,
    price: 14,
    credits: 500,
    features: [
      'Up to 500 credits/month',
      'Access to Tier 1-2 models',
      'Email support',
      'Personal use only',
      'Basic analytics',
    ],
  },
  {
    plan: Plan.CREATOR,
    price: 29,
    credits: 2000,
    features: [
      'Up to 2,000 credits/month',
      'Access to all models',
      'Video generation included',
      '2x priority processing',
      'Priority support',
      'Public profile on platform',
    ],
    popular: true,
  },
  {
    plan: Plan.STUDIO,
    price: 59,
    credits: 8000,
    features: [
      'Up to 8,000 credits/month',
      'Unlimited access',
      '5x priority processing',
      'Avatar training included',
      'Dedicated support',
      'Marketplace featured listing',
      'API access',
    ],
  },
  {
    plan: Plan.ENTERPRISE,
    price: 99,
    credits: 20000,
    features: [
      'Up to 20,000 credits/month',
      'Complete priority access',
      'Custom credit limits',
      'Dedicated account manager',
      '24/7 phone support',
      'SLA guaranteed',
      'White-label options',
    ],
  },
];

export default function PricingPage() {
  const { isLoaded, isSignedIn } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900">Simple, Transparent Pricing</h1>
          <p className="mt-4 text-lg text-slate-600">
            Choose the perfect plan for your creative needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <Card
              key={plan.plan}
              className={`relative flex flex-col ${
                plan.popular ? 'border-primary-500 border-2 shadow-xl' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
                  <span className="inline-block rounded-full bg-primary-500 px-4 py-1 text-sm font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader>
                <h2 className="text-2xl font-bold text-slate-900">{plan.plan}</h2>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">${plan.price}</span>
                  <span className="text-slate-600">/month</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm font-medium text-slate-700">
                    {plan.credits.toLocaleString()} credits
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col">
                <ul className="mb-8 space-y-3 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 flex-shrink-0 text-green-500 mt-0.5" />
                      <span className="text-sm text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {isLoaded && isSignedIn ? (
                  <Link href={`/checkout/${plan.plan}`}>
                    <Button
                      className="w-full"
                      variant={plan.popular ? 'primary' : 'secondary'}
                    >
                      Get Started
                    </Button>
                  </Link>
                ) : (
                  <Link href="/sign-up">
                    <Button
                      className="w-full"
                      variant={plan.popular ? 'primary' : 'secondary'}
                    >
                      Sign Up
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold text-slate-900 mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                q: 'Can I change plans anytime?',
                a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
              },
              {
                q: 'What happens to unused credits?',
                a: 'Credits reset each month. Unused credits do not carry over to the next month.',
              },
              {
                q: 'Is there a free trial?',
                a: 'New users get 100 free credits to try the platform. After that, you can choose any paid plan.',
              },
              {
                q: 'Can I cancel anytime?',
                a: 'Yes, you can cancel your subscription at any time. No long-term contracts required.',
              },
            ].map((item, idx) => (
              <Card key={idx}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-slate-900">{item.q}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
