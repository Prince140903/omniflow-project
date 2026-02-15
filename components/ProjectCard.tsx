import Image from "next/image";

interface ProjectCardProps {
  client: string;
  logo: string;
  location: string;
  scope: string;
  industry: string;
}

export default function ProjectCard({ client, logo, location, scope, industry }: ProjectCardProps) {
  return (
    <div className="bg-white border border-industrial-gray-300 p-6 rounded hover:shadow-lg hover:border-primary-500 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="h-10 flex items-center">
          <Image
            src={logo}
            alt={client}
            width={120}
            height={40}
            className="h-8 w-auto object-contain"
          />
        </div>
        <span className="text-xs font-medium bg-primary-50 text-primary-600 px-2 py-1 rounded flex-shrink-0 ml-2">
          {industry}
        </span>
      </div>
      <h3 className="text-lg font-bold text-primary-900 mb-2">{client}</h3>
      <div className="flex items-center gap-2 text-sm text-industrial-gray-500 mb-3">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {location}
      </div>
      <p className="text-sm text-industrial-gray-700 leading-relaxed">{scope}</p>
    </div>
  );
}
