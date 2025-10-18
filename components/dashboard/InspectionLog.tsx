'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { PlusIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

interface Inspection {
  id: string;
  assetId: string;
  timestamp: string;
  status: 'pending' | 'confirmed' | 'failed';
  dataHash: string;
}

export function InspectionLog() {
  const { address, isConnected } = useAccount();
  const [inspections] = useState<Inspection[]>([
    {
      id: '0x1a2b3c',
      assetId: 'ASSET-001',
      timestamp: new Date().toISOString(),
      status: 'confirmed',
      dataHash: '0xabcd1234...',
    },
  ]);

  const [showLogForm, setShowLogForm] = useState(false);

  if (!isConnected) {
    return (
      <div className="bg-black border border-gray-800 rounded-lg p-12 text-center">
        <DocumentTextIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 mb-4">Connect your wallet to view and log inspections</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Inspection Data Logs</h3>
        <button
          onClick={() => setShowLogForm(!showLogForm)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          Log New Inspection
        </button>
      </div>

      {showLogForm && (
        <div className="bg-black border border-gray-800 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-white mb-4">New Inspection Log</h4>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Asset ID
              </label>
              <input
                type="text"
                placeholder="ASSET-001"
                className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Drone ID
              </label>
              <input
                type="text"
                placeholder="0x..."
                className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Data Hash (IPFS CID)
              </label>
              <input
                type="text"
                placeholder="Qm..."
                className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Submit to X Layer
              </button>
              <button
                type="button"
                onClick={() => setShowLogForm(false)}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-black border border-gray-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-900 border-b border-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                Inspection ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                Asset ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                Timestamp
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {inspections.map((inspection) => (
              <tr key={inspection.id} className="hover:bg-gray-900 transition-colors">
                <td className="px-6 py-4 text-sm text-white font-mono">
                  {inspection.id}
                </td>
                <td className="px-6 py-4 text-sm text-white">
                  {inspection.assetId}
                </td>
                <td className="px-6 py-4 text-sm text-gray-400">
                  {new Date(inspection.timestamp).toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-lg ${
                      inspection.status === 'confirmed'
                        ? 'bg-green-500 bg-opacity-10 text-green-500'
                        : inspection.status === 'pending'
                        ? 'bg-blue-500 bg-opacity-10 text-blue-500'
                        : 'bg-red-500 bg-opacity-10 text-red-500'
                    }`}
                  >
                    {inspection.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={`https://www.okx.com/explorer/xlayer/tx/${inspection.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-400 text-sm"
                  >
                    View on Explorer
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
