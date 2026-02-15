import Image from "next/image";
import type { Industry } from "@/data/industries";

interface IndustryCardProps {
  industry: Industry;
}

export default function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <div className="bg-white border border-industrial-gray-300 rounded overflow-hidden hover:shadow-lg hover:border-primary-500 transition-all group">
      <div className="aspect-[16/9] relative overflow-hidden">
        <Image
          src={industry.image}
          alt={industry.name}
          width={480}
          height={270}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent"></div>
        <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white">
          {industry.name}
        </h3>
      </div>
      <div className="p-5">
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
    </div>
  );
}
