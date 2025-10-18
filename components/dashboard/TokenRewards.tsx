'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { CurrencyDollarIcon, TrophyIcon } from '@heroicons/react/24/outline';

interface TokenReward {
  id: string;
  assetId: string;
  amount: string;
  timestamp: string;
  reason: string;
  claimed: boolean;
}

export function TokenRewards() {
  const { isConnected } = useAccount();
  const [rewards] = useState<TokenReward[]>([
    {
      id: '0x7f6e5d',
      assetId: 'ASSET-001',
      amount: '50 MST',
      timestamp: new Date().toISOString(),
      reason: 'Completed preventive maintenance',
      claimed: true,
    },
    {
      id: '0x4c3b2a',
      assetId: 'ASSET-002',
      amount: '75 MST',
      timestamp: new Date().toISOString(),
      reason: 'Early anomaly response',
      claimed: false,
    },
  ]);

  const totalEarned = rewards.reduce((sum, reward) => {
    const amount = parseInt(reward.amount.split(' ')[0]);
    return sum + amount;
  }, 0);

  const unclaimedRewards = rewards.filter(r => !r.claimed);

  if (!isConnected) {
    return (
      <div className="bg-black border border-gray-800 rounded-lg p-12 text-center">
        <CurrencyDollarIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 mb-4">Connect your wallet to view token rewards</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Maintenance Service Tokens (MST)</h3>
        <div className="flex items-center gap-2 px-3 py-1 bg-gray-900 rounded-lg border border-gray-800">
          <TrophyIcon className="h-5 w-5 text-blue-500" />
          <span className="text-sm text-gray-400">Total Earned: {totalEarned} MST</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black border border-gray-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500 bg-opacity-10 rounded-lg">
              <CurrencyDollarIcon className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Total Balance</p>
              <p className="text-2xl font-bold text-white">{totalEarned} MST</p>
            </div>
          </div>
        </div>

        <div className="bg-black border border-gray-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-500 bg-opacity-10 rounded-lg">
              <TrophyIcon className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Unclaimed</p>
              <p className="text-2xl font-bold text-white">{unclaimedRewards.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-black border border-gray-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500 bg-opacity-10 rounded-lg">
              <CurrencyDollarIcon className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Total Rewards</p>
              <p className="text-2xl font-bold text-white">{rewards.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black border border-gray-800 rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-900 border-b border-gray-800">
          <h4 className="text-lg font-semibold text-white">Reward History</h4>
        </div>
        <div className="divide-y divide-gray-800">
          {rewards.map((reward) => (
            <div
              key={reward.id}
              className="px-6 py-4 hover:bg-gray-900 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex-1">
                  <p className="text-white font-medium mb-1">{reward.reason}</p>
                  <p className="text-sm text-gray-400">
                    Asset: {reward.assetId} • {new Date(reward.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-green-500 mb-1">
                    +{reward.amount}
                  </p>
                  {reward.claimed ? (
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-lg bg-green-500 bg-opacity-10 text-green-500">
                      Claimed
                    </span>
                  ) : (
                    <button className="px-3 py-1 text-xs font-medium bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                      Claim Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
