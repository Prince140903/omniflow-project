"use client";

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

// Generate random CAPTCHA
const generateCaptcha = (): string => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
};

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [captchaText, setCaptchaText] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  // Generate CAPTCHA on component mount and handle URL parameters
  useEffect(() => {
    setCaptchaText(generateCaptcha());

    // Check for product enquiry parameters in URL
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const partner = params.get("partner");

    if (product && partner) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi Omniflow Technologies,\n\nI am interested in the following product:\n\nProduct: ${product}\nPartner: ${partner}\n\nPlease provide more details including pricing, availability, and specifications.\n\nRegards`,
      }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const refreshCaptcha = () => {
    setCaptchaText(generateCaptcha());
    setCaptchaInput("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus({ type: null, message: "" });

    // Validate CAPTCHA
    if (captchaInput.toUpperCase() !== captchaText) {
      setSubmitStatus({
        type: "error",
        message: "Invalid CAPTCHA. Please try again.",
      });
      refreshCaptcha();
      return;
    }

    // Check environment variables
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSubmitStatus({
        type: "error",
        message:
          "Email service is not configured. Please contact the administrator.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company,
          phone: formData.phone,
          message: formData.message,
        },
        publicKey,
      );

      if (result.status === 200) {
        setSubmitStatus({
          type: "success",
          message: "Thank you for your message! We will get back to you soon.",
        });
        // Reset form
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          message: "",
        });
        setCaptchaInput("");
        refreshCaptcha();
      }
    } catch (error) {
      console.error("Email sending failed:", error);
      setSubmitStatus({
        type: "error",
        message:
          "Failed to send message. Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-industrial-gray-300 p-8 rounded-lg">
      <h3 className="text-xl font-bold text-primary-900 mb-6">
        Send us a message
      </h3>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-industrial-gray-700 mb-2"
          >
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-industrial-gray-700 mb-2"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-industrial-gray-700 mb-2"
          >
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-industrial-gray-700 mb-2"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-industrial-gray-700 mb-2"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          ></textarea>
        </div>

        {/* CAPTCHA Section */}
        <div>
          <label className="block text-sm font-medium text-industrial-gray-700 mb-2">
            Verification Code *
          </label>
          <div className="flex gap-3 items-center mb-2">
            <div className="bg-industrial-gray-100 border border-industrial-gray-300 px-4 py-2 rounded select-none font-mono text-lg font-bold tracking-widest text-primary-900 line-through decoration-wavy decoration-primary-400">
              {captchaText}
            </div>
            <button
              type="button"
              onClick={refreshCaptcha}
              className="p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-50 rounded transition-colors"
              title="Refresh CAPTCHA"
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
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>
          <input
            type="text"
            id="captcha"
            name="captcha"
            required
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            placeholder="Enter code"
            className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Privacy Policy Checkbox */}
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="privacy"
            required
            className="mt-1 w-4 h-4 text-primary-600 border-industrial-gray-300 rounded focus:ring-2 focus:ring-primary-500"
          />
          <label htmlFor="privacy" className="text-sm text-industrial-gray-700">
            I agree to comply with{" "}
            <a
              href="/privacy-policy"
              className="text-primary-600 hover:text-primary-800 underline"
            >
              Privacy Policy
            </a>
          </label>
        </div>

        {/* Status Messages */}
        {submitStatus.type && (
          <div
            className={`p-4 rounded ${
              submitStatus.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {submitStatus.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent-orange hover:bg-accent-red text-white font-semibold px-6 py-3 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}
