'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';

export function Header() {
  return (
    <header className="bg-black border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheckIcon className="h-8 w-8 text-blue-500" />
            <div>
              <h1 className="text-xl font-bold text-white">AssetScan</h1>
              <p className="text-xs text-gray-500">X Layer Network</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-gray-900 rounded-lg border border-gray-800">
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-400">Chain ID: 196</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </nav>
    </header>
  );
}
