'use client'
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "@/context/themeContext";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ContactPage: React.FC = () => {
  const { theme, isLoading } = useTheme();
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isVisible, setIsVisible] = useState(false);

  // Animation trigger
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Fetch recommended products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProductsLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Failed to fetch products");
        const data: Product[] = await response.json();
        // Get random 6 products for recommendations
        const shuffled = data.sort(() => 0.5 - Math.random());
        setProducts(shuffled.slice(0, 6));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setProductsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Theme configurations
  const themeConfig = {
    light: {
      sectionBg: "bg-gray-50",
      containerBg: "bg-white",
      cardBg: "bg-white",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-600",
      accent: "text-blue-600",
      border: "border-gray-200",
      inputBg: "bg-white border-gray-300 focus:border-blue-500",
      buttonBg: "bg-blue-600 hover:bg-blue-700",
      shadow: "shadow-lg",
      gradient: "bg-gradient-to-r from-blue-50 to-indigo-50",
    },
    dark: {
      sectionBg: "bg-gray-900",
      containerBg: "bg-gray-800",
      cardBg: "bg-gray-800",
      textPrimary: "text-white",
      textSecondary: "text-gray-300",
      accent: "text-cyan-400",
      border: "border-gray-700",
      inputBg: "bg-gray-700 border-gray-600 focus:border-cyan-500 text-white",
      buttonBg: "bg-cyan-500 hover:bg-cyan-600",
      shadow: "shadow-xl shadow-black/20",
      gradient: "bg-gradient-to-r from-gray-800 to-gray-900",
    },
    colorful: {
      sectionBg: "bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50",
      containerBg: "bg-white/80 backdrop-blur-sm",
      cardBg: "bg-white/90 backdrop-blur-sm",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-700",
      accent:
        "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600",
      border: "border-purple-200",
      inputBg: "bg-white/80 border-purple-300 focus:border-purple-500",
      buttonBg:
        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
      shadow: "shadow-xl shadow-purple-200/30",
      gradient: "bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100",
    },
  };

  const config = themeConfig[theme];

  // Contact info data
  const contactInfo = [
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 765-4321"],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Email",
      details: ["hello@store.com", "support@store.com"],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: "Address",
      details: ["123 Commerce Street", "New York, NY 10001"],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Hours",
      details: ["Mon - Fri: 9AM - 6PM", "Sat - Sun: 10AM - 4PM"],
    },
  ];

  // Handle form submission
  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 3000);
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSubmitStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);

    // Reset status after 3 seconds
    setTimeout(() => setSubmitStatus("idle"), 3000);
  };

  // Handle input change
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Star rating component
  const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className={`text-sm ${config.textSecondary} ml-1`}>
          ({rating})
        </span>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div
        className={`${config.sectionBg} min-h-screen flex items-center justify-center`}
      >
        <div className="animate-pulse">
          <div className="w-16 h-16 bg-gray-300 rounded-full animate-bounce"></div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${config.sectionBg} min-h-screen pt-24 transition-all duration-700 ease-in-out`}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div
            className={`text-center ${
              isVisible ? "animate-fadeInUp" : "opacity-0"
            }`}
          >
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold ${config.textPrimary} leading-tight mb-6`}
            >
              Get In <span className={config.accent}>Touch</span>
            </h1>
            <p
              className={`text-lg sm:text-xl ${config.textSecondary} leading-relaxed mb-8 max-w-3xl mx-auto`}
            >
              Have questions about our products? Need support? Want to
              collaborate? We would love to hear from you. Reach out and lets start
              a conversation.
            </p>
          </div>
        </div>

        {/* Background decorations for colorful theme */}
        {theme === "colorful" && (
          <>
            <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-10 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-orange-400 to-red-400 rounded-full opacity-10 animate-pulse delay-1000"></div>
          </>
        )}
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 ${
              theme === "dark"
                ? "lg:grid-cols-1 max-w-4xl mx-auto"
                : theme === "colorful"
                ? "lg:grid-cols-3 gap-8"
                : "lg:grid-cols-2 gap-12"
            }`}
          >
            {/* Contact Form */}
            <div
              className={`${theme === "colorful" ? "lg:col-span-2" : ""} ${
                theme === "dark" ? "mb-12" : ""
              }`}
            >
              <div
                className={`${config.containerBg} ${config.border} rounded-2xl p-8 ${config.shadow} transition-all duration-300`}
              >
                <h2 className={`text-2xl font-bold ${config.textPrimary} mb-6`}>
                  Send us a Message
                </h2>

                <div className="space-y-6">
                  <div
                    className={`grid grid-cols-1 ${
                      theme === "dark" ? "md:grid-cols-2" : "sm:grid-cols-2"
                    } gap-6`}
                  >
                    <div>
                      <label
                        className={`block text-sm font-medium ${config.textPrimary} mb-2`}
                      >
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${config.inputBg} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label
                        className={`block text-sm font-medium ${config.textPrimary} mb-2`}
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${config.inputBg} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className={`block text-sm font-medium ${config.textPrimary} mb-2`}
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${config.inputBg} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-sm font-medium ${config.textPrimary} mb-2`}
                    >
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className={`w-full px-4 py-3 rounded-lg border ${config.inputBg} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none`}
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`w-full ${config.buttonBg} text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      "Send Message"
                    )}
                  </button>

                  {submitStatus === "success" && (
                    <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                      Message sent successfully! We will get back to you soon.
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                      Please fill in all required fields.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div
              className={
                theme === "dark"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                  : "space-y-6"
              }
            >
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className={`${config.cardBg} ${config.border} rounded-xl p-6 ${config.shadow} transition-all duration-300 hover:scale-105`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: "fadeInUp 0.6s ease-out forwards",
                  }}
                >
                  <div className={`${config.accent} mb-4`}>{info.icon}</div>
                  <h3
                    className={`text-lg font-semibold ${config.textPrimary} mb-3`}
                  >
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p
                        key={detailIndex}
                        className={`${config.textSecondary} text-sm`}
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Products Section */}
      <section
        className={`${config.gradient} py-16 transition-all duration-700 ease-in-out`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl md:text-4xl font-bold ${config.textPrimary} mb-4`}
            >
              While You are Here
            </h2>
            <p className={`text-lg ${config.textSecondary} max-w-2xl mx-auto`}>
              Check out these recommended products that our customers love
            </p>
          </div>

          {productsLoading ? (
            <div
              className={`grid grid-cols-1 ${
                theme === "dark"
                  ? "lg:grid-cols-2 gap-6"
                  : theme === "colorful"
                  ? "sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "sm:grid-cols-2 lg:grid-cols-3 gap-8"
              }`}
            >
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`${config.cardBg} p-6 rounded-lg ${config.border} animate-pulse`}
                >
                  <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                  <div className="bg-gray-300 h-4 rounded mb-2"></div>
                  <div className="bg-gray-300 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-300 h-4 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 ${
                theme === "dark"
                  ? "lg:grid-cols-2 gap-6"
                  : theme === "colorful"
                  ? "sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "sm:grid-cols-2 lg:grid-cols-3 gap-8"
              }`}
            >
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className={`group ${config.cardBg} ${
                    config.border
                  } rounded-xl overflow-hidden ${
                    config.shadow
                  } transition-all duration-300 hover:scale-105 ${
                    theme === "dark" ? "flex items-center space-x-4 p-6" : ""
                  }`}
                  style={{
                    animationDelay: `${index * 150}ms`,
                    animation: "fadeInUp 0.6s ease-out forwards",
                  }}
                >
                  {theme === "dark" ? (
                    // List layout for dark theme
                    <>
                      <div className="flex-shrink-0">
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                          <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      </div>
                      <div className="flex-grow min-w-0">
                        <h3
                          className={`${config.textPrimary} font-semibold text-lg mb-2 truncate`}
                        >
                          {product.title}
                        </h3>
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`text-emerald-400 font-bold text-xl`}
                          >
                            ${product.price}
                          </span>
                          <StarRating rating={product.rating.rate} />
                        </div>
                        <button
                          className={`${config.buttonBg} text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm`}
                        >
                          View Product
                        </button>
                      </div>
                    </>
                  ) : (
                    // Card layout for light and colorful themes
                    <>
                      <div
                        className={`relative ${
                          theme === "colorful" ? "h-48" : "h-56"
                        } overflow-hidden`}
                      >
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div
                          className={`absolute top-2 right-2 ${config.containerBg} px-2 py-1 rounded-full text-xs font-semibold ${config.textPrimary}`}
                        >
                          {product.category}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3
                          className={`${config.textPrimary} font-semibold text-lg mb-2 line-clamp-2 group-hover:${config.accent} transition-colors duration-300`}
                        >
                          {product.title}
                        </h3>
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={`${
                              theme === "colorful"
                                ? "text-purple-600"
                                : "text-green-600"
                            } font-bold text-xl`}
                          >
                            ${product.price}
                          </span>
                          <StarRating rating={product.rating.rate} />
                        </div>
                        <button
                          className={`w-full ${config.buttonBg} text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105`}
                        >
                          View Product
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ContactPage;
