"use client";

interface EnquireButtonProps {
  productName: string;
  partnerName: string;
  className?: string;
  variant?: "primary" | "compact";
}

export default function EnquireButton({
  productName,
  partnerName,
  className = "",
  variant = "primary",
}: EnquireButtonProps) {
  const handleEnquire = () => {
    const subject = encodeURIComponent(
      `Enquiry for ${productName}`
    );
    const body = encodeURIComponent(
      `Hi Omniflow Technologies,\n\nI am interested in the following product:\n\nProduct: ${productName}\nPartner: ${partnerName}\n\nPlease provide more details including pricing, availability, and specifications.\n\nRegards`
    );
    window.location.href = `mailto:info@omniflowtech.com?subject=${subject}&body=${body}`;
  };

  if (variant === "compact") {
    return (
      <button
        onClick={handleEnquire}
        className={`inline-flex items-center gap-1.5 text-sm font-medium text-accent-orange hover:text-accent-red transition-colors ${className}`}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        Enquire Now
      </button>
    );
  }

  return (
    <button
      onClick={handleEnquire}
      className={`inline-flex items-center gap-2 bg-accent-orange hover:bg-accent-red text-white font-semibold px-6 py-3 rounded transition-colors ${className}`}
    >
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
      Enquire Now
    </button>
  );
}
