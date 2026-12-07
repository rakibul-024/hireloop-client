"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Briefcase, MapPin, Search, Building2, UserCheck, Star } from "lucide-react";

const trendingRoles = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
];

const stats = [
  { label: "Active Jobs", value: "50K", icon: Briefcase },
  { label: "Companies", value: "12K", icon: Building2 },
  { label: "Job Seekers", value: "2M", icon: UserCheck },
  { label: "Satisfaction Rate", value: "97%", icon: Star },
];

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="relative overflow-hidden bg-[#0b0b0e] px-4 pt-12 pb-20 text-white sm:px-6 sm:pt-16">
      {/* Top Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-72 w-full max-w-3xl -translate-x-1/2 rounded-full bg-[#585df2]/10 blur-3xl" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#15151a] px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] text-zinc-300 uppercase">
          <span aria-hidden="true">💼</span>
          <span>50,000+ NEW JOBS THIS MONTH</span>
        </div>

        {/* Heading */}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Find Your Dream Job Today
        </h1>

        {/* Subheading */}
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          HireLoop connects top talent with world-class companies. Browse thousands of
          curated opportunities and land your next role — faster.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-8 flex w-full max-w-2xl flex-col items-stretch gap-2 rounded-2xl border border-white/10 bg-[#131317]/95 p-2 shadow-xl sm:flex-row sm:items-center sm:rounded-full sm:pl-5"
        >
          <div className="flex flex-1 items-center gap-2.5 px-2 py-2 sm:px-0 sm:py-0">
            <Search className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          <div className="hidden h-5 w-[1px] bg-white/10 sm:block" />

          <div className="flex flex-1 items-center gap-2.5 border-t border-white/10 px-2 py-2 sm:border-t-0 sm:px-3 sm:py-0">
            <MapPin className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            aria-label="Search jobs"
            className="flex h-10 w-full items-center justify-center rounded-xl bg-[#585df2] text-white transition-colors hover:bg-[#494ee0] sm:h-10 sm:w-10 sm:rounded-full"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Trending Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
          <span>Trending Position</span>
          {trendingRoles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setQuery(role)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-zinc-300 transition-colors hover:border-[#585df2]/50 hover:text-white"
            >
              {role}
            </button>
          ))}
        </div>

        {/* Globe & Mid Copy */}
        <div className="relative mt-10 flex w-full max-w-4xl flex-col items-center justify-end pt-20 pb-10 sm:mt-12 sm:pt-32 sm:pb-14">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
            <Image
              src="/images/globe.png"
              alt="Global opportunities"
              width={900}
              height={520}
              unoptimized
              className="h-auto w-full max-w-3xl translate-y-12 object-cover opacity-85 sm:translate-y-16"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-transparent to-[#0b0b0e]/70" />
          </div>

          <p className="relative z-10 max-w-lg text-lg leading-snug font-medium text-zinc-300 sm:text-2xl">
            Assisting over{" "}
            <span className="font-semibold text-white">15,000 job seekers</span>{" "}
            find their dream positions.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="relative z-10 mt-2 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121216]/90 p-5 backdrop-blur-sm sm:p-6"
              >
                <Icon className="mb-8 h-4 w-4 text-zinc-400" />
                <div>
                  <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{item.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;