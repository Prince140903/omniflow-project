import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  href?: string;
}

export default function ServiceCard({ title, description, href }: ServiceCardProps) {
  const content = (
    <>
      <h3 className="text-lg font-bold text-primary-900 mb-3 group-hover:text-primary-600 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-industrial-gray-700 leading-relaxed">{description}</p>
      {href && (
        <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-primary-500 group-hover:text-primary-600 transition-colors">
          Learn More
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      )}
    </>
  );

  const className = "bg-white border border-industrial-gray-300 p-6 rounded hover:shadow-lg hover:border-primary-500 transition-all group";

  if (href) {
    return (
      <Link href={href} className={`block ${className}`}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
