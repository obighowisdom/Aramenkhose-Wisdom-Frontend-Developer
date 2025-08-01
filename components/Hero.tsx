import React from "react";
import Image from "next/image";
import { useTheme } from "@/context/themeContext";
import { useState } from "react";
import NavBar from "./NavBar";

const HeroSection: React.FC = () => {
  const { theme, isLoading } = useTheme();
  // Theme configurations
  const themeConfig = {
    light: {
      sectionBg: "bg-gray-50",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-600",
      accent: "text-blue-600",
      primaryBtn: "bg-blue-600 hover:bg-blue-700 text-white",
      secondaryBtn:
        "border-2 border-gray-300 hover:border-gray-400 text-gray-700",
      floatingBg: "bg-white",
      statsBg: "bg-transparent",
    },
    dark: {
      sectionBg: "bg-gray-900",
      textPrimary: "text-white",
      textSecondary: "text-gray-300",
      accent: "text-cyan-400",
      primaryBtn: "bg-cyan-500 hover:bg-cyan-600 text-gray-900",
      secondaryBtn:
        "border-2 border-gray-600 hover:border-gray-500 text-gray-300",
      floatingBg: "bg-gray-800",
      statsBg: "bg-gray-800/80 backdrop-blur-sm",
    },
    colorful: {
      sectionBg: "bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-700",
      accent:
        "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600",
      primaryBtn:
        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white",
      secondaryBtn:
        "border-2 border-purple-300 hover:border-purple-400 text-purple-700",
      floatingBg: "bg-white/90 backdrop-blur-sm",
      statsBg: "bg-white/80 backdrop-blur-sm",
    },
  };

  const config = themeConfig[theme];
  const isReversed = theme === "colorful";
  const isDark = theme === "dark";

  if (isLoading) {
    return (
      <section
        className={`${config.sectionBg} min-h-screen flex items-center justify-center transition-all duration-700 ease-in-out`}
      >
        <div className="animate-pulse">
          <div className="w-16 h-16 bg-gray-300 rounded-full animate-bounce"></div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`${config.sectionBg} min-h-screen flex mt-20 items-center relative overflow-hidden transition-all duration-700 ease-in-out`}
    >
      {/* Dark theme background image */}
      {isDark && (
        <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Fashion collection showcase"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gray-900/70"></div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ease-in-out ${
            isReversed ? "lg:grid-flow-col-dense" : ""
          }`}
        >
          {/* Text Content */}
          <div
            className={`space-y-8 transform transition-all duration-700 ease-in-out ${
              isReversed ? "lg:col-start-2 translate-x-0" : "translate-x-0"
            } ${isDark ? `${config.statsBg} p-8 rounded-2xl` : ""}`}
          >
            <div className="space-y-4">
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold ${config.textPrimary} leading-tight transform transition-all duration-700 ease-in-out`}
              >
                <span className="inline-block transform transition-transform duration-500 hover:scale-105">
                  Discover Your
                </span>
                <span
                  className={`${config.accent} block transform transition-all duration-700 ease-in-out delay-100`}
                >
                  Perfect Style
                </span>
              </h1>
              <p
                className={`text-lg sm:text-xl ${config.textSecondary} leading-relaxed max-w-lg transform transition-all duration-700 ease-in-out delay-200`}
              >
                Explore our curated collection of premium fashion items designed
                to elevate your wardrobe and express your unique personality.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 transform transition-all duration-700 ease-in-out delay-300">
              <button
                className={`${config.primaryBtn} font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-lg`}
              >
                Shop Now
              </button>
              <button
                className={`${config.secondaryBtn} font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-lg`}
              >
                View Collection
              </button>
            </div>

            <div
              className={`flex items-center space-x-8 pt-4 ${
                isDark ? "" : config.statsBg
              } ${
                isDark ? "" : "p-4 rounded-xl"
              } transform transition-all duration-700 ease-in-out delay-400`}
            >
              <div className="text-center transform transition-transform duration-300 hover:scale-110">
                <div className={`text-2xl font-bold ${config.textPrimary}`}>
                  10K+
                </div>
                <div className={`text-sm ${config.textSecondary}`}>
                  Happy Customers
                </div>
              </div>
              <div className="text-center transform transition-transform duration-300 hover:scale-110">
                <div className={`text-2xl font-bold ${config.textPrimary}`}>
                  500+
                </div>
                <div className={`text-sm ${config.textSecondary}`}>
                  Products
                </div>
              </div>
              <div className="text-center transform transition-transform duration-300 hover:scale-110">
                <div className={`text-2xl font-bold ${config.textPrimary}`}>
                  4.9
                </div>
                <div className={`text-sm ${config.textSecondary}`}>Rating</div>
              </div>
            </div>
          </div>

          {/* Image - Only visible in light and colorful themes */}
          {!isDark && (
            <div
              className={`relative transform transition-all duration-700 ease-in-out ${
                isReversed
                  ? "lg:col-start-1 -translate-x-4 lg:translate-x-0"
                  : "translate-x-0"
              }`}
            >
              <div className="relative h-96 lg:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-700 ease-in-out hover:shadow-3xl hover:scale-105">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Fashion collection showcase"
                  fill
                  className="object-cover transition-transform duration-700 ease-in-out"
                  priority
                />
              </div>

              {/* Floating elements */}
              <div
                className={`absolute -top-4 -right-4 ${config.floatingBg} rounded-full p-4 shadow-lg transform transition-all duration-700 ease-in-out hover:scale-110`}
              >
                <div
                  className={`w-12 h-12 ${
                    theme === "colorful"
                      ? "bg-gradient-to-r from-purple-100 to-pink-100"
                      : "bg-blue-100"
                  } rounded-full flex items-center justify-center`}
                >
                  <svg
                    className={`w-6 h-6 ${
                      theme === "colorful" ? "text-purple-600" : "text-blue-600"
                    } transition-colors duration-300`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              <div
                className={`absolute -bottom-4 -left-4 ${config.floatingBg} rounded-xl p-4 shadow-lg transform transition-all duration-700 ease-in-out hover:scale-110`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 ${
                      theme === "colorful"
                        ? "bg-gradient-to-r from-green-100 to-emerald-100"
                        : "bg-green-100"
                    } rounded-full flex items-center justify-center`}
                  >
                    <svg
                      className={`w-4 h-4 ${
                        theme === "colorful"
                          ? "text-emerald-600"
                          : "text-green-600"
                      } transition-colors duration-300`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </div>
                  <div>
                    <div
                      className={`text-sm font-semibold ${config.textPrimary}`}
                    >
                      Free Shipping
                    </div>
                    <div className={`text-xs ${config.textSecondary}`}>
                      On orders $50+
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Colorful theme decorative elements */}
      {theme === "colorful" && (
        <>
          <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-orange-400 to-red-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-5 w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-20 animate-pulse delay-500"></div>
        </>
      )}
    </section>
  );
};

export default HeroSection;
