'use client';

import { CubeTransparentIcon, BoltIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-black to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Immutable Drone Data & AI Verification
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Secure, transparent, and automated asset inspection platform built on X Layer
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800">
              <BoltIcon className="h-5 w-5 text-blue-500" />
              <span className="text-sm text-white">5,000 TPS</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800">
              <CubeTransparentIcon className="h-5 w-5 text-green-500" />
              <span className="text-sm text-white">Low Gas Fees</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800">
              <ShieldCheckIcon className="h-5 w-5 text-blue-500" />
              <span className="text-sm text-white">Fast Finality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
