'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface AIReport {
  id: string;
  inspectionId: string;
  anomalyType: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
  verified: boolean;
}

export function AIReports() {
  const { isConnected } = useAccount();
  const [reports] = useState<AIReport[]>([
    {
      id: '0x9f8e7d',
      inspectionId: '0x1a2b3c',
      anomalyType: 'Structural Crack',
      severity: 'high',
      timestamp: new Date().toISOString(),
      verified: true,
    },
    {
      id: '0x6c5b4a',
      inspectionId: '0x1a2b3c',
      anomalyType: 'Surface Corrosion',
      severity: 'medium',
      timestamp: new Date().toISOString(),
      verified: true,
    },
  ]);

  if (!isConnected) {
    return (
      <div className="bg-black border border-gray-800 rounded-lg p-12 text-center">
        <ExclamationTriangleIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 mb-4">Connect your wallet to view AI reports</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">AI Anomaly Reports</h3>
        <div className="flex items-center gap-2 px-3 py-1 bg-gray-900 rounded-lg border border-gray-800">
          <CheckCircleIcon className="h-5 w-5 text-green-500" />
          <span className="text-sm text-gray-400">AI Verified</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-black border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">
                  {report.anomalyType}
                </h4>
                <p className="text-sm text-gray-400 font-mono">
                  Report ID: {report.id}
                </p>
              </div>
              <span
                className={`inline-flex px-3 py-1 text-xs font-medium rounded-lg ${
                  report.severity === 'high'
                    ? 'bg-red-500 bg-opacity-10 text-red-500'
                    : report.severity === 'medium'
                    ? 'bg-blue-500 bg-opacity-10 text-blue-500'
                    : 'bg-green-500 bg-opacity-10 text-green-500'
                }`}
              >
                {report.severity.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Inspection ID:</span>
                <span className="text-white font-mono">{report.inspectionId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Timestamp:</span>
                <span className="text-white">
                  {new Date(report.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Verification:</span>
                <span className="flex items-center gap-1 text-green-500">
                  <CheckCircleIcon className="h-4 w-4" />
                  Verified
                </span>
              </div>
            </div>
            <button className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm">
              View Full Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
