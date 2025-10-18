'use client';

import { useState } from 'react';
import { InspectionLog } from './dashboard/InspectionLog';
import { AIReports } from './dashboard/AIReports';
import { InsuranceContracts } from './dashboard/InsuranceContracts';
import { TokenRewards } from './dashboard/TokenRewards';

const tabs = [
  { id: 'inspections', name: 'Inspections', component: InspectionLog },
  { id: 'ai-reports', name: 'AI Reports', component: AIReports },
  { id: 'insurance', name: 'Insurance', component: InsuranceContracts },
  { id: 'rewards', name: 'Rewards', component: TokenRewards },
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('inspections');

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || InspectionLog;

  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">Dashboard</h2>
          <div className="border-b border-gray-800">
            <nav className="flex gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-500'
                      : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
        <ActiveComponent />
      </div>
    </section>
  );
}
