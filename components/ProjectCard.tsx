import Image from "next/image";

interface ProjectCardProps {
  client: string;
  logo: string;
  description: string;
  industry: string;
}

export default function ProjectCard({ client, logo, description, industry }: ProjectCardProps) {
  return (
    <div className="bg-white border border-industrial-gray-300 p-6 rounded hover:shadow-lg hover:border-primary-500 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="h-14 w-40 flex items-center justify-start flex-shrink-0">
          <Image
            src={logo}
            alt={client}
            width={160}
            height={56}
            className="max-h-14 max-w-full w-auto h-auto object-contain"
          />
        </div>
        <span className="text-xs font-medium bg-primary-50 text-primary-600 px-2 py-1 rounded flex-shrink-0 ml-2">
          {industry}
        </span>
      </div>
      <h3 className="text-lg font-bold text-primary-900 mb-3">{client}</h3>
      <p className="text-sm text-industrial-gray-700 leading-relaxed">{description}</p>
    </div>
  );
}
