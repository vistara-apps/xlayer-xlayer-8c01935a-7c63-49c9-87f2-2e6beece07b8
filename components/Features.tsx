'use client';

import { 
  DocumentCheckIcon, 
  CpuChipIcon, 
  ShieldCheckIcon, 
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Immutable Inspection Data Log',
    description: 'Securely logs drone flight paths, timestamps, and unique hashes of inspection data directly to X Layer blockchain.',
    icon: DocumentCheckIcon,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
  },
  {
    name: 'AI Anomaly Report Attestation',
    description: 'Authorized AI models submit on-chain attestations confirming detection and classification of identified anomalies.',
    icon: CpuChipIcon,
    color: 'text-green-500',
    bgColor: 'bg-green-500',
  },
  {
    name: 'Parametric Insurance Contracts',
    description: 'Smart contracts automatically disburse insurance claims upon verifiable on-chain data triggers.',
    icon: ShieldCheckIcon,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
  },
  {
    name: 'Maintenance Service Incentive Tokens',
    description: 'Utility tokens awarded for proactively addressing predictive maintenance alerts.',
    icon: CurrencyDollarIcon,
    color: 'text-green-500',
    bgColor: 'bg-green-500',
  },
];

export function Features() {
  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Core Features</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Leveraging X Layer's low gas fees and fast finality for efficient asset management
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-black border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 ${feature.bgColor} bg-opacity-10 rounded-lg`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
