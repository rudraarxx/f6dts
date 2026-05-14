"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = ["All", "BIM", "Structural", "Management"];

const projects = [
  {
    id: "high-rise-bim",
    title: "Commercial High-Rise Coordination",
    category: "BIM",
    client: "Skyline Developers",
    color: "tech-cyan",
    href: "/projects/high-rise-bim"
  },
  {
    id: "industrial-audit",
    title: "Heavy Industrial Plant Assessment",
    category: "Structural",
    client: "Global Manufacturing Corp",
    color: "amber-500",
    href: "/projects/industrial-audit"
  },
  {
    id: "stadium-roof",
    title: "Stadium Roof Value Engineering",
    category: "Structural",
    client: "Metro Sports Authority",
    color: "tech-blue",
    href: "/projects/high-rise-bim" // Stub link for demo
  },
  {
    id: "hospital-pm",
    title: "Healthcare Facility Expansion",
    category: "Management",
    client: "City General Hospital",
    color: "primary",
    href: "/projects/high-rise-bim" // Stub link for demo
  }
];

export default function ProjectsIndexPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(
    project => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <div className="py-12 md:py-20 container mx-auto px-4 sm:px-6 lg:px-8 min-h-[80vh]">
      <div className="mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Project Portfolio
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed mb-8">
          A showcase of our technical excellence across structural engineering, BIM coordination, and project management. 
          Select a category below to filter our case studies.
        </p>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-white text-slate-900 shadow-md"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Link 
                href={project.href}
                className="group block relative overflow-hidden rounded-2xl bg-[#0f172a] border border-white/10 aspect-[4/3] md:aspect-[3/2]"
              >
                {/* Technical Blueprint Placeholder Image */}
                <div className="absolute inset-0 bg-grid-technical opacity-30 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
                
                {/* Technical Accent Line */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-${project.color} opacity-70`} />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className={`inline-block px-2.5 py-1 mb-3 text-xs font-mono font-bold uppercase tracking-wider rounded bg-${project.color}/20 text-${project.color} w-max border border-${project.color}/30`}>
                    {project.category}
                  </span>
                  <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-tech-cyan transition-colors">
                    {project.title}
                  </h2>
                  <div className="flex items-center justify-between">
                    <p className="text-muted-foreground text-sm font-medium">
                      Client: <span className="text-slate-300">{project.client}</span>
                    </p>
                    <div className={`flex items-center text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity text-${project.color}`}>
                      View Case Study
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
