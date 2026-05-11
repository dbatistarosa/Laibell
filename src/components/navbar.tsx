import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import { UserButton, currentUser } from '@clerk/nextjs';

export async function Navbar() {
  const user = await currentUser();

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary-500" />
            <span className="text-xl font-bold text-slate-900">Laibell</span>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <UserButton />
            ) : (
              <>
                <Link href="/sign-in">
                  <button className="text-sm font-medium text-slate-600 hover:text-slate-900">
                    Sign In
                  </button>
                </Link>
                <Link href="/sign-up">
                  <button className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600">
                    Get Started
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
