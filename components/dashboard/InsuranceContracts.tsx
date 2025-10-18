'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { ShieldCheckIcon, BanknotesIcon } from '@heroicons/react/24/outline';

interface InsuranceContract {
  id: string;
  assetId: string;
  premium: string;
  payoutAmount: string;
  status: 'active' | 'claimed' | 'expired';
  triggerCondition: string;
}

export function InsuranceContracts() {
  const { isConnected } = useAccount();
  const [contracts] = useState<InsuranceContract[]>([
    {
      id: '0x3e4d5c',
      assetId: 'ASSET-001',
      premium: '10 OKB',
      payoutAmount: '1000 OKB',
      status: 'active',
      triggerCondition: 'High severity anomaly detected',
    },
  ]);

  if (!isConnected) {
    return (
      <div className="bg-black border border-gray-800 rounded-lg p-12 text-center">
        <ShieldCheckIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 mb-4">Connect your wallet to view insurance contracts</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Parametric Insurance Contracts</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
          <ShieldCheckIcon className="h-5 w-5" />
          New Contract
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {contracts.map((contract) => (
          <div
            key={contract.id}
            className="bg-black border border-gray-800 rounded-lg p-6"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">
                  Contract {contract.id}
                </h4>
                <p className="text-sm text-gray-400">
                  Asset: {contract.assetId}
                </p>
              </div>
              <span
                className={`inline-flex px-3 py-1 text-xs font-medium rounded-lg ${
                  contract.status === 'active'
                    ? 'bg-green-500 bg-opacity-10 text-green-500'
                    : contract.status === 'claimed'
                    ? 'bg-blue-500 bg-opacity-10 text-blue-500'
                    : 'bg-gray-500 bg-opacity-10 text-gray-500'
                }`}
              >
                {contract.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-900 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Premium Paid</p>
                <p className="text-lg font-semibold text-white">{contract.premium}</p>
              </div>
              <div className="bg-gray-900 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Payout Amount</p>
                <p className="text-lg font-semibold text-white">{contract.payoutAmount}</p>
              </div>
              <div className="bg-gray-900 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <p className="text-lg font-semibold text-white capitalize">{contract.status}</p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-4 mb-4">
              <p className="text-xs text-gray-400 mb-2">Trigger Condition</p>
              <p className="text-sm text-white">{contract.triggerCondition}</p>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                <BanknotesIcon className="h-5 w-5" />
                Claim Payout
              </button>
              <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
