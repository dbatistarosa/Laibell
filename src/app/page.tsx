import { SignUpButton, SignInButton, currentUser } from '@clerk/nextjs';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Sparkles, Zap, Palette, Video } from 'lucide-react';

export default async function Home() {
  const user = await currentUser();
  if (user) redirect('/dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold text-white">Laibell</span>
            </div>
            <div className="flex items-center gap-4">
              <SignInButton mode="modal">
                <button className="btn-secondary">Sign In</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="btn-primary">Get Started</button>
              </SignUpButton>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white sm:text-6xl lg:text-7xl">
            Create. Generate. Share.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-slate-300">
            Professional AI-generated images and videos for content creators. No skill required.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <SignUpButton mode="modal">
              <button className="btn-primary text-lg">Start Creating</button>
            </SignUpButton>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <Palette className="h-8 w-8" />,
              title: 'Flux Pro',
              description: 'Fast & beautiful image generation',
            },
            {
              icon: <Zap className="h-8 w-8" />,
              title: 'SDXL Ultra',
              description: 'High-quality detailed images',
            },
            {
              icon: <Video className="h-8 w-8" />,
              title: 'Kling Video',
              description: 'Cinematic short-form videos',
            },
            {
              icon: <Sparkles className="h-8 w-8" />,
              title: 'Seedance 2.0',
              description: 'Ultra-realistic 4K videos',
            },
          ].map((feature, i) => (
            <div key={i} className="card text-center">
              <div className="mb-4 flex justify-center text-primary-400">{feature.icon}</div>
              <h3 className="font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-white">Simple Pricing</h2>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'Starter', price: 14, credits: '500/mo' },
            { name: 'Creator', price: 29, credits: '2,000/mo' },
            { name: 'Studio', price: 59, credits: '8,000/mo' },
            { name: 'Enterprise', price: 99, credits: '20,000/mo' },
          ].map((plan) => (
            <div key={plan.name} className="card">
              <h3 className="font-semibold text-slate-900">{plan.name}</h3>
              <p className="mt-2 text-3xl font-bold text-primary-500">${plan.price}</p>
              <p className="mt-2 text-sm text-slate-600">{plan.credits} credits</p>
              <SignUpButton mode="modal">
                <button className="btn-primary mt-6 w-full">Choose Plan</button>
              </SignUpButton>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-slate-400">
          <p>&copy; 2024 Laibell. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
