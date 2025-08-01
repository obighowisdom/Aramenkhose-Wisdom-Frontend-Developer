"use client";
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

const ProductsSection: React.FC = () => {
  const { theme, isLoading: themeLoading } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // Theme configurations
  const themeConfig = {
    light: {
      sectionBg: "bg-gray-50",
      containerBg: "bg-white",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-600",
      accent: "text-blue-600",
      buttonBg: "bg-blue-600 hover:bg-blue-700",
      cardBorder: "border border-gray-200",
      cardHover: "hover:shadow-lg",
      priceColor: "text-green-600",
    },
    dark: {
      sectionBg: "bg-gray-900",
      containerBg: "bg-gray-800",
      textPrimary: "text-white",
      textSecondary: "text-gray-300",
      accent: "text-cyan-400",
      buttonBg: "bg-cyan-500 hover:bg-cyan-600",
      cardBorder: "border border-gray-700",
      cardHover: "hover:bg-gray-750",
      priceColor: "text-emerald-400",
    },
    colorful: {
      sectionBg: "bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50",
      containerBg: "bg-white/90 backdrop-blur-sm",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-700",
      accent:
        "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600",
      buttonBg:
        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
      cardBorder: "border border-purple-200",
      cardHover: "hover:shadow-xl hover:shadow-purple-200/50",
      priceColor: "text-purple-600",
    },
  };

  const config = themeConfig[theme];

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Failed to fetch products");
        const data: Product[] = await response.json();
        setProducts(data);
        setDisplayedProducts(data.slice(0, productsPerPage));
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Load more products
  const loadMoreProducts = async () => {
    setLoadingMore(true);
    // Simulate API delay for smooth UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    const nextPage = currentPage + 1;
    const startIndex = currentPage * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const newProducts = products.slice(startIndex, endIndex);

    setDisplayedProducts((prev) => [...prev, ...newProducts]);
    setCurrentPage(nextPage);
    setLoadingMore(false);
  };

  const hasMoreProducts = displayedProducts.length < products.length;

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

  if (themeLoading || loading) {
    return (
      <section
        className={`${config.sectionBg} py-16 transition-all duration-700 ease-in-out`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`${config.containerBg} p-6 rounded-lg ${config.cardBorder} animate-pulse`}
              >
                <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                <div className="bg-gray-300 h-4 rounded mb-2"></div>
                <div className="bg-gray-300 h-4 rounded w-3/4 mb-2"></div>
                <div className="bg-gray-300 h-4 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={`${config.sectionBg} py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`${config.textPrimary} text-xl`}>Error: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`${config.sectionBg} py-16 transition-all duration-700 ease-in-out`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className={`text-3xl md:text-4xl font-bold ${config.textPrimary} mb-4 transition-all duration-500`}
          >
            Our Products
          </h2>
          <p
            className={`text-lg ${config.textSecondary} max-w-2xl mx-auto transition-all duration-500`}
          >
            Discover our carefully curated collection of premium products
          </p>
        </div>

        {/* Products Grid/List based on theme */}
        <div
          className={`transition-all duration-700 ease-in-out ${
            theme === "dark"
              ? "space-y-4"
              : theme === "colorful"
              ? "columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          }`}
        >
          {displayedProducts.map((product, index) => {
            // Dynamic heights for colorful theme nested grid
            const getCardHeight = () => {
              if (theme !== "colorful") return "";
              const heights = ["h-80", "h-96", "h-72", "h-88", "h-64", "h-84"];
              return heights[index % heights.length];
            };

            return (
              <div
                key={product.id}
                className={`group transition-all duration-500 ease-in-out transform hover:scale-105 ${
                  theme === "dark"
                    ? `${config.containerBg} ${config.cardBorder} rounded-lg p-6 flex items-center space-x-6 ${config.cardHover}`
                    : theme === "colorful"
                    ? `${config.containerBg} ${
                        config.cardBorder
                      } rounded-lg overflow-hidden ${
                        config.cardHover
                      } transition-shadow duration-300 break-inside-avoid mb-4 ${getCardHeight()}`
                    : `${config.containerBg} ${config.cardBorder} rounded-lg overflow-hidden ${config.cardHover} transition-shadow duration-300`
                }`}
                style={{
                  animationDelay: `${index * 100}ms`,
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
                      <p
                        className={`${config.textSecondary} text-sm mb-3 line-clamp-2`}
                      >
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className={`${config.priceColor} font-bold text-xl`}
                        >
                          ${product.price}
                        </span>
                        <StarRating rating={product.rating.rate} />
                      </div>
                    </div>
                  </>
                ) : (
                  // Card layout for light and colorful themes
                  <>
                    <div
                      className={`relative overflow-hidden ${
                        theme === "colorful" ? "h-40 sm:h-48" : "h-64"
                      }`}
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
                      {/* Gradient overlay for colorful theme */}
                      {theme === "colorful" && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      )}
                    </div>
                    <div className={theme === "colorful" ? "p-4" : "p-6"}>
                      <h3
                        className={`${config.textPrimary} font-semibold ${
                          theme === "colorful"
                            ? "text-base mb-2"
                            : "text-lg mb-2"
                        } line-clamp-2 group-hover:${
                          config.accent
                        } transition-colors duration-300`}
                      >
                        {product.title}
                      </h3>
                      {theme !== "colorful" && (
                        <p
                          className={`${config.textSecondary} text-sm mb-4 line-clamp-3`}
                        >
                          {product.description}
                        </p>
                      )}
                      <div
                        className={`flex items-center justify-between ${
                          theme === "colorful" ? "mb-3" : "mb-4"
                        }`}
                      >
                        <span
                          className={`${config.priceColor} font-bold ${
                            theme === "colorful" ? "text-lg" : "text-xl"
                          }`}
                        >
                          ${product.price}
                        </span>
                        <StarRating rating={product.rating.rate} />
                      </div>
                      <button
                        className={`w-full ${config.buttonBg} text-white ${
                          theme === "colorful"
                            ? "py-2 px-3 text-sm"
                            : "py-2 px-4"
                        } rounded-lg font-semibold transition-all duration-300 transform hover:scale-105`}
                      >
                        {theme === "colorful" ? "Add" : "Add to Cart"}
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {hasMoreProducts && (
          <div className="text-center mt-12">
            <button
              onClick={loadMoreProducts}
              disabled={loadingMore}
              className={`${config.buttonBg} text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
            >
              {loadingMore ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Loading...</span>
                </div>
              ) : (
                "See More Products"
              )}
            </button>
          </div>
        )}
      </div>

      {/* Colorful theme decorative elements */}
      {theme === "colorful" && (
        <>
          <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-orange-400 to-red-400 rounded-full opacity-10 animate-pulse delay-1000"></div>
        </>
      )}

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

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default ProductsSection;
