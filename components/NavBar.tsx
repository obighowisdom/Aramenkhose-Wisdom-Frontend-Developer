'use client'
import React, { useState, useEffect } from "react";
import { useTheme } from "@/context/themeContext";
import { ThemeType } from "@/app/types/theme";

const NavBar: React.FC = () => {
  const { theme, setTheme, isLoading } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", icon: "🏠" },
       { name: "About", href: "/about", icon: "ℹ️" },
    { name: "Contact", href: "/contact", icon: "📞" },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const navbar = document.getElementById("navbar");
      const themeDropdown = document.getElementById("theme-dropdown");

      if (navbar && !navbar.contains(event.target as Node)) {
        setIsOpen(false);
      }

      // Close theme dropdown when clicking outside
      if (themeDropdown && !themeDropdown.contains(event.target as Node)) {
        const themeSwitchers = document.querySelectorAll(
          "[data-theme-switcher]"
        );
        let clickedOnSwitcher = false;
        themeSwitchers.forEach((switcher) => {
          if (switcher.contains(event.target as Node)) {
            clickedOnSwitcher = true;
          }
        });
        if (!clickedOnSwitcher) {
          // Close any open theme dropdowns
          const closeEvent = new CustomEvent("closeThemeDropdown");
          document.dispatchEvent(closeEvent);
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Theme configurations
  const themeConfig = {
    light: {
      navBg: isScrolled ? "bg-white/95" : "bg-white/80",
      navBorder: "border border-gray-200/50",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-600",
      accent: "text-blue-600",
      hoverBg: "hover:bg-gray-100",
      mobileBg: "bg-white",
      buttonBg: "bg-gray-100 hover:bg-gray-200",
      shadow: "shadow-lg shadow-gray-200/50",
    },
    dark: {
      navBg: isScrolled ? "bg-gray-900/95" : "bg-gray-900/80",
      navBorder: "border border-gray-700/50",
      textPrimary: "text-white",
      textSecondary: "text-gray-300",
      accent: "text-cyan-400",
      hoverBg: "hover:bg-gray-700",
      mobileBg: "bg-gray-800",
      buttonBg: "bg-gray-700 hover:bg-gray-600",
      shadow: "shadow-xl shadow-black/30",
    },
    colorful: {
      navBg: isScrolled ? "bg-white/95" : "bg-white/70",
      navBorder: "border border-purple-200/50",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-700",
      accent:
        "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600",
      hoverBg: "hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50",
      mobileBg: "bg-gradient-to-br from-purple-50 to-pink-50",
      buttonBg:
        "bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200",
      shadow: "shadow-xl shadow-purple-200/30",
    },
  };

  const config = themeConfig[theme];

  // Theme switcher component
  const ThemeSwitcher = () => {
    const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);

    const themeOptions = [
      {
        value: "light",
        label: "Light",
        icon: (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
      {
        value: "dark",
        label: "Dark",
        icon: (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        ),
      },
      {
        value: "colorful",
        label: "Neon",
        icon: (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zM3 15a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-1zm6-11a1 1 0 011-1h1a1 1 0 011 1v2H9V4zm2 3v3a3 3 0 106 0V7h-6zm6 0h1a1 1 0 011 1v1a1 1 0 01-1 1h-1V7z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
    ];

    const currentTheme = themeOptions.find((option) => option.value === theme);

    return (
      <div className="relative" id="theme-dropdown" data-theme-switcher>
        <button
          onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
          className={`
            ${config.buttonBg} ${config.textPrimary}
            flex items-center space-x-2 px-3 py-2 rounded-lg
            transition-all duration-300 transform hover:scale-105
          `}
        >
          {currentTheme?.icon}
          <span className="text-sm font-medium">{currentTheme?.label}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${
              isThemeDropdownOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown Menu */}
        <div
          className={`
          absolute top-full right-0 mt-2 w-40
          ${config.mobileBg} ${config.navBorder} ${config.shadow}
          rounded-lg backdrop-blur-xl overflow-hidden
          transition-all duration-300 transform origin-top-right z-50
          ${
            isThemeDropdownOpen
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }
        `}
        >
          {themeOptions.map((option, index) => (
            <button
              key={option.value}
              onClick={() => {
                setTheme(option.value as ThemeType);
                setIsThemeDropdownOpen(false);
              }}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 text-left
                ${config.textPrimary} ${config.hoverBg}
                transition-all duration-200 hover:scale-105
                ${
                  theme === option.value ? "bg-blue-50 dark:bg-blue-900/20" : ""
                }
              `}
              style={{
                animationDelay: `${index * 50}ms`,
                animation: isThemeDropdownOpen
                  ? "slideInFromTop 0.3s ease-out forwards"
                  : "",
              }}
            >
              {option.icon}
              <span className="text-sm font-medium">{option.label}</span>
              {theme === option.value && (
                <svg
                  className="w-4 h-4 ml-auto text-blue-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-200 animate-pulse h-16 rounded-xl"></div>
        </div>
      </nav>
    );
  }

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
        theme === "dark" ? "p-4" : "p-4"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`
          ${config.navBg} ${config.navBorder} ${config.shadow}
          backdrop-blur-xl rounded-xl px-6 py-4
          transition-all duration-700 ease-in-out
          ${isScrolled ? "scale-95" : "scale-100"}
        `}
        >
          {theme === "dark" ? (
            // Dark theme - Sidebar style
            <div className="flex items-center justify-between">
              {/* Logo/Brand */}
              <div
                className={`${config.textPrimary} text-xl font-bold transition-colors duration-300`}
              >
                ✨ Store
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-8">
                {navLinks.map((link, index) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`
                      ${config.textPrimary} ${config.hoverBg} 
                      px-4 py-2 rounded-lg transition-all duration-300 
                      hover:scale-105 hover:${config.accent}
                      transform hover:translate-y-[-2px]
                    `}
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: "slideInFromTop 0.6s ease-out forwards",
                    }}
                  >
                    <span className="mr-2">{link.icon}</span>
                    {link.name}
                  </a>
                ))}
                <div className="ml-4">
                  <ThemeSwitcher />
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                className={`lg:hidden ${config.buttonBg} p-2 rounded-lg transition-all duration-300 transform hover:scale-110`}
                onClick={() => setIsOpen(!isOpen)}
              >
                <svg
                  className={`h-6 w-6 ${
                    config.textPrimary
                  } transition-transform duration-300 ${
                    isOpen ? "rotate-90" : "rotate-0"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>

              {/* Mobile Sidebar */}
              <div
                className={`
                lg:hidden fixed top-20 right-4 
                ${config.mobileBg} ${config.navBorder} ${config.shadow}
                rounded-xl p-6 backdrop-blur-xl
                transition-all duration-500 ease-in-out transform
                ${
                  isOpen
                    ? "opacity-100 scale-100 translate-x-0"
                    : "opacity-0 scale-95 translate-x-4 pointer-events-none"
                }
              `}
              >
                <div className="space-y-4">
                  {navLinks.map((link, index) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`
                        block ${config.textPrimary} ${config.hoverBg}
                        px-4 py-3 rounded-lg transition-all duration-300
                        hover:scale-105 hover:${config.accent}
                        transform hover:translate-x-2
                      `}
                      onClick={() => setIsOpen(false)}
                      style={{
                        animationDelay: `${index * 100}ms`,
                        animation: isOpen
                          ? "slideInFromRight 0.4s ease-out forwards"
                          : "",
                      }}
                    >
                      <span className="mr-3">{link.icon}</span>
                      {link.name}
                    </a>
                  ))}
                  <div className="pt-4 border-t border-gray-600">
                    <ThemeSwitcher />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Light and Colorful themes - Horizontal layout
            <div className="flex items-center justify-between">
              {/* Logo/Brand */}
              <div
                className={`${config.textPrimary} text-xl font-bold transition-all duration-300 hover:scale-105`}
              >
                {theme === "colorful" ? (
                  <span className={config.accent}>✨ Store</span>
                ) : (
                  "✨ Store"
                )}
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navLinks.map((link, index) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`
                      ${config.textPrimary} ${config.hoverBg}
                      px-4 py-2 rounded-lg transition-all duration-300
                      hover:scale-105 hover:${config.accent}
                      transform hover:translate-y-[-2px]
                      ${
                        theme === "colorful"
                          ? "hover:shadow-lg hover:shadow-purple-200/50"
                          : ""
                      }
                    `}
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: "slideInFromTop 0.6s ease-out forwards",
                    }}
                  >
                    <span className="mr-2">{link.icon}</span>
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Theme Switcher and Mobile Menu */}
              <div className="flex items-center space-x-4">
                <div className="hidden sm:block">
                  <ThemeSwitcher />
                </div>

                <button
                  className={`md:hidden ${config.buttonBg} p-2 rounded-lg transition-all duration-300 transform hover:scale-110`}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <svg
                    className={`h-6 w-6 ${
                      config.textPrimary
                    } transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
              </div>

              {/* Mobile Dropdown */}
              <div
                className={`
                md:hidden absolute top-full left-0 right-0 mt-2
                ${config.mobileBg} ${config.navBorder} ${config.shadow}
                rounded-xl mx-4 p-6 backdrop-blur-xl
                transition-all duration-500 ease-in-out transform origin-top
                ${
                  isOpen
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
                }
              `}
              >
                <div className="space-y-4">
                  {navLinks.map((link, index) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`
                        block ${config.textPrimary} ${config.hoverBg}
                        px-4 py-3 rounded-lg transition-all duration-300
                        hover:scale-105 hover:${config.accent}
                        transform hover:translate-x-2
                        ${
                          theme === "colorful"
                            ? "hover:shadow-md hover:shadow-purple-200/30"
                            : ""
                        }
                      `}
                      onClick={() => setIsOpen(false)}
                      style={{
                        animationDelay: `${index * 50}ms`,
                        animation: isOpen
                          ? "slideInFromTop 0.4s ease-out forwards"
                          : "",
                      }}
                    >
                      <span className="mr-3">{link.icon}</span>
                      {link.name}
                    </a>
                  ))}
                  <div className="pt-4 border-t border-gray-200 sm:hidden">
                    <ThemeSwitcher />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInFromTop {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </nav>
  );
};

export default NavBar;
