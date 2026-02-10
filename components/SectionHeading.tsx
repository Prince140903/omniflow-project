interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, light, centered }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2 className={`text-3xl font-bold mb-4 ${light ? "text-white" : "text-primary-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base max-w-3xl ${centered ? "mx-auto" : ""} ${light ? "text-primary-100" : "text-industrial-gray-700"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
