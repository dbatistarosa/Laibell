'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CreditCard, Settings } from 'lucide-react';
import { PRICING_TIERS } from '@/lib/utils';
import { Plan } from '@prisma/client';

export default function BillingPage() {
  const { data: user, isLoading } = useQuery({
    queryKey: ['user', 'me'],
    queryFn: async () => {
      const response = await axios.get('/api/user/me');
      return response.data;
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (plan: Plan) => {
      const response = await axios.post('/api/billing/checkout', { plan });
      return response.data;
    },
    onSuccess: (data) => {
      // In production, redirect to Stripe checkout
      window.location.href = data.checkoutUrl;
    },
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  const currentPlan = user?.subscription?.plan;
  const currentPlanInfo = currentPlan ? PRICING_TIERS[currentPlan] : null;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Billing & Subscription</h1>
        <p className="mt-2 text-slate-600">Manage your subscription and billing information</p>
      </div>

      {/* Current Plan */}
      {currentPlanInfo && (
        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-slate-900">Current Plan</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-slate-600">Plan</p>
                <p className="text-2xl font-bold text-slate-900">{currentPlanInfo.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Monthly Price</p>
                <p className="text-2xl font-bold text-primary-500">${currentPlanInfo.price}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Monthly Credits</p>
                <p className="text-xl font-semibold text-slate-900">
                  {currentPlanInfo.credits.toLocaleString()}
                </p>
              </div>
              <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                <Settings className="h-4 w-4" />
                Manage Subscription
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-slate-900">Billing Information</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-slate-600">Email</p>
                <p className="font-medium text-slate-900">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Next Billing Date</p>
                <p className="font-medium text-slate-900">
                  {user?.subscription?.nextBillingDate
                    ? new Date(user.subscription.nextBillingDate).toLocaleDateString()
                    : 'N/A'}
                </p>
              </div>
              <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                <CreditCard className="h-4 w-4" />
                Update Payment Method
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Other Plans */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">Other Plans</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(PRICING_TIERS).map(([plan, info]) => {
            const isCurrentPlan = plan === currentPlan;
            return (
              <Card
                key={plan}
                className={isCurrentPlan ? 'border-primary-500 border-2' : ''}
              >
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-slate-900">{info.name}</h3>
                  <p className="mt-2 text-2xl font-bold text-primary-500">${info.price}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    {info.credits.toLocaleString()} credits/mo
                  </p>
                  {!isCurrentPlan && (
                    <Button
                      onClick={() => checkoutMutation.mutate(plan as Plan)}
                      disabled={checkoutMutation.isPending}
                      className="mt-4 w-full"
                    >
                      {checkoutMutation.isPending ? 'Processing...' : 'Upgrade'}
                    </Button>
                  )}
                  {isCurrentPlan && (
                    <div className="mt-4 rounded-lg bg-green-100 py-2 text-center text-sm font-medium text-green-800">
                      Current Plan
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
