interface StatBlockProps {
  label: string;
  value: string;
}

export default function StatBlock({ label, value }: StatBlockProps) {
  return (
    <div className="border border-industrial-gray-300 p-4 rounded">
      <h3 className="font-semibold text-primary-900 mb-1">{label}</h3>
      <p className="text-sm text-industrial-gray-600">{value}</p>
    </div>
  );
}
