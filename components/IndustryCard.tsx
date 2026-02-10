import type { Industry } from "@/data/industries";

interface IndustryCardProps {
  industry: Industry;
}

export default function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <div className="bg-white border border-industrial-gray-300 p-6 rounded hover:shadow-lg hover:border-primary-500 transition-all">
      <div className="w-12 h-12 bg-primary-50 rounded flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      </div>
      <h3 className="text-lg font-bold text-primary-900 mb-3">{industry.name}</h3>
      <p className="text-sm text-industrial-gray-700 leading-relaxed mb-4">{industry.description}</p>
      <ul className="space-y-1.5">
        {industry.applications.map((app, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-industrial-gray-600">
            <svg className="w-4 h-4 text-accent-yellow flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {app}
          </li>
        ))}
      </ul>
    </div>
  );
}
