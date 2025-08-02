"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "@/context/themeContext";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  skills: string[];
}

interface Stat {
  label: string;
  value: string;
  icon: JSX.Element;
}

const AboutPage: React.FC = () => {
  const { theme, isLoading } = useTheme();
  const [activeTab, setActiveTab] = useState<"story" | "team" | "values">(
    "story"
  );
  const [isVisible, setIsVisible] = useState(false);

  // Animation trigger
  useEffect(() => {
    setIsVisible(true);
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
      buttonBg: "bg-blue-600 hover:bg-blue-700",
      tabActive: "bg-blue-600 text-white",
      tabInactive: "bg-gray-100 text-gray-600 hover:bg-gray-200",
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
      buttonBg: "bg-cyan-500 hover:bg-cyan-600",
      tabActive: "bg-cyan-500 text-gray-900",
      tabInactive: "bg-gray-700 text-gray-300 hover:bg-gray-600",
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
      buttonBg:
        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
      tabActive: "bg-gradient-to-r from-purple-600 to-pink-600 text-white",
      tabInactive: "bg-purple-100 text-purple-700 hover:bg-purple-200",
      shadow: "shadow-xl shadow-purple-200/30",
      gradient: "bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100",
    },
  };

  const config = themeConfig[theme];

  // Sample data
  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b29c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      bio: "Visionary leader with 10+ years in e-commerce and retail innovation.",
      skills: ["Leadership", "Strategy", "Innovation"],
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      bio: "Tech enthusiast building scalable solutions for modern commerce.",
      skills: ["Full Stack", "DevOps", "AI/ML"],
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Head of Design",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      bio: "Creative mind crafting beautiful and intuitive user experiences.",
      skills: ["UI/UX", "Branding", "Product Design"],
    },
    {
      id: 4,
      name: "David Kim",
      role: "Marketing Director",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      bio: "Growth hacker connecting brands with their perfect audience.",
      skills: ["Digital Marketing", "Analytics", "Growth"],
    },
  ];

  const stats: Stat[] = [
    {
      label: "Happy Customers",
      value: "50K+",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      label: "Products Sold",
      value: "1M+",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      ),
    },
    {
      label: "Years Experience",
      value: "10+",
      icon: (
        <svg
          className="w-8 h-8"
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
    },
    {
      label: "Global Reach",
      value: "25+",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
  ];

  const values = [
    {
      title: "Innovation",
      description:
        "We constantly push boundaries to deliver cutting-edge solutions.",
      icon: "💡",
    },
    {
      title: "Quality",
      description: "Every product meets our highest standards of excellence.",
      icon: "⭐",
    },
    {
      title: "Sustainability",
      description:
        "Committed to environmentally responsible business practices.",
      icon: "🌱",
    },
    {
      title: "Community",
      description:
        "Building meaningful connections with our customers and partners.",
      icon: "🤝",
    },
  ];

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
            className={`grid grid-cols-1 ${
              theme === "dark" ? "lg:grid-cols-1 text-center" : "lg:grid-cols-2"
            } gap-12 items-center`}
          >
            <div
              className={`${isVisible ? "animate-fadeInUp" : "opacity-0"} ${
                theme === "dark" ? "order-2" : ""
              }`}
            >
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold ${config.textPrimary} leading-tight mb-6`}
              >
                About <span className={config.accent}>Our Story</span>
              </h1>
              <p
                className={`text-lg sm:text-xl ${
                  config.textSecondary
                } leading-relaxed mb-8 max-w-2xl ${
                  theme === "dark" ? "mx-auto" : ""
                }`}
              >
                We are passionate innovators dedicated to transforming the way
                people shop and connect with brands. Our journey began with a
                simple mission: make quality products accessible to everyone.
              </p>
              <button
                className={`${config.buttonBg} text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl`}
              >
                Learn More
              </button>
            </div>

            {theme !== "dark" && (
              <div
                className={`relative ${
                  isVisible ? "animate-fadeInRight" : "opacity-0"
                }`}
              >
                <div className="relative h-96 lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Our team collaborating"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}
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

      {/* Stats Section */}
      <section
        className={`${config.gradient} py-16 transition-all duration-700 ease-in-out`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-2 lg:grid-cols-4 gap-8 ${
              theme === "dark"
                ? "bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl"
                : ""
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center ${
                  isVisible ? "animate-fadeInUp" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`${config.accent} mb-4 flex justify-center`}>
                  {stat.icon}
                </div>
                <div
                  className={`text-2xl lg:text-3xl font-bold ${config.textPrimary} mb-2`}
                >
                  {stat.value}
                </div>
                <div className={`text-sm ${config.textSecondary}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div
            className={`flex justify-center mb-12 ${
              theme === "dark" ? "space-x-2" : "space-x-1"
            }`}
          >
            {(["story", "team", "values"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeTab === tab ? config.tabActive : config.tabInactive
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="transition-all duration-500 ease-in-out">
            {activeTab === "story" && (
              <div
                className={`${config.containerBg} ${config.border} rounded-2xl p-8 ${config.shadow} transition-all duration-300`}
              >
                <div
                  className={`grid grid-cols-1 ${
                    theme === "colorful" ? "lg:grid-cols-3" : "lg:grid-cols-2"
                  } gap-8`}
                >
                  <div className={theme === "colorful" ? "lg:col-span-2" : ""}>
                    <h3
                      className={`text-2xl font-bold ${config.textPrimary} mb-6`}
                    >
                      Our Journey
                    </h3>
                    <div className={`space-y-6 ${config.textSecondary}`}>
                      <p className="text-lg leading-relaxed">
                        Founded in 2014, our company started as a small startup
                        with big dreams. We believed that everyone deserves
                        access to quality products without breaking the bank.
                      </p>
                      <p className="text-lg leading-relaxed">
                        Today, we have grown into a global platform serving
                        millions of customers worldwide, but our core values
                        remain unchanged: innovation, quality, and customer
                        satisfaction.
                      </p>
                      <p className="text-lg leading-relaxed">
                        We continue to push boundaries, embrace new
                        technologies, and create meaningful connections between
                        brands and consumers.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4
                      className={`text-xl font-semibold ${config.textPrimary} mb-4`}
                    >
                      Key Milestones
                    </h4>
                    <div className="space-y-3">
                      {[
                        { year: "2014", event: "Company Founded" },
                        { year: "2016", event: "First 1K Customers" },
                        { year: "2018", event: "Global Expansion" },
                        { year: "2020", event: "Mobile App Launch" },
                        { year: "2023", event: "AI Integration" },
                      ].map((milestone, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3"
                        >
                          <div
                            className={`w-3 h-3 ${
                              config.accent.includes("gradient")
                                ? "bg-purple-500"
                                : "bg-current"
                            } rounded-full ${config.accent}`}
                          ></div>
                          <span
                            className={`font-semibold ${config.textPrimary}`}
                          >
                            {milestone.year}
                          </span>
                          <span className={config.textSecondary}>
                            - {milestone.event}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "team" && (
              <div
                className={`grid grid-cols-1 ${
                  theme === "dark"
                    ? "lg:grid-cols-2"
                    : theme === "colorful"
                    ? "md:grid-cols-2 lg:grid-cols-4"
                    : "md:grid-cols-2 lg:grid-cols-3"
                } gap-8`}
              >
                {teamMembers.map((member, index) => (
                  <div
                    key={member.id}
                    className={`${config.cardBg} ${config.border} rounded-2xl p-6 ${config.shadow} transition-all duration-300 hover:scale-105 group`}
                    style={{
                      animationDelay: `${index * 150}ms`,
                      animation: "fadeInUp 0.6s ease-out forwards",
                    }}
                  >
                    <div className="relative h-48 w-full rounded-xl overflow-hidden mb-6">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <h3
                      className={`text-xl font-bold ${config.textPrimary} mb-2`}
                    >
                      {member.name}
                    </h3>
                    <p className={`${config.accent} font-semibold mb-3`}>
                      {member.role}
                    </p>
                    <p
                      className={`${config.textSecondary} text-sm mb-4 leading-relaxed`}
                    >
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className={`px-3 py-1 ${
                            theme === "colorful"
                              ? "bg-purple-100 text-purple-700"
                              : theme === "dark"
                              ? "bg-gray-700 text-gray-300"
                              : "bg-gray-100 text-gray-700"
                          } text-xs rounded-full`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "values" && (
              <div
                className={`grid grid-cols-1 ${
                  theme === "dark" ? "lg:grid-cols-2" : "md:grid-cols-2"
                } gap-8`}
              >
                {values.map((value, index) => (
                  <div
                    key={index}
                    className={`${config.cardBg} ${config.border} rounded-2xl p-8 ${config.shadow} transition-all duration-300 hover:scale-105`}
                    style={{
                      animationDelay: `${index * 200}ms`,
                      animation: "fadeInUp 0.6s ease-out forwards",
                    }}
                  >
                    <div className="text-4xl mb-4">{value.icon}</div>
                    <h3
                      className={`text-2xl font-bold ${config.textPrimary} mb-4`}
                    >
                      {value.title}
                    </h3>
                    <p
                      className={`${config.textSecondary} text-lg leading-relaxed`}
                    >
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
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

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
