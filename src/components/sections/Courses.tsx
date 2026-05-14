"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const courses = [
  {
    title: "Revit Architecture Fundamentals",
    software: "Revit",
    level: "Beginner to Intermediate",
    duration: "40 Hours",
    certification: true,
    color: "tech-blue"
  },
  {
    title: "Advanced Structural Detailing",
    software: "Tekla Structures",
    level: "Advanced",
    duration: "60 Hours",
    certification: true,
    color: "tech-cyan"
  },
  {
    title: "Civil Infrastructure Modeling",
    software: "Civil 3D",
    level: "Intermediate",
    duration: "45 Hours",
    certification: true,
    color: "amber-500"
  }
];

export function Courses() {
  return (
    <section className="py-24 bg-background relative border-t border-white/5">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-grid-technical opacity-20 pointer-events-none mask-gradient-left" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Training Academy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Master Professional BIM Tools
            </h2>
            <p className="text-muted-foreground text-lg">
              Industry-aligned curriculum designed by practicing engineers to bridge the gap between academic theory and practical application.
            </p>
          </div>
          
          <Button variant="outline" className="hidden md:flex shrink-0 border-white/20 hover:bg-white/5">
            View All Courses
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col bg-[#0f172a] rounded-2xl border border-white/10 overflow-hidden group hover:border-white/20 transition-all"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <span className={`px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded bg-${course.color}/10 text-${course.color}`}>
                    {course.software}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <PlayCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {course.title}
                </h3>
                
                <div className="space-y-3 mt-6">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Award className="w-4 h-4 mr-3 text-white/40" />
                    {course.level}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 mr-3 text-white/40" />
                    {course.duration}
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t border-white/5 bg-white/[0.02] flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Syllabus & Details</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
        
        <Button variant="outline" className="w-full mt-8 md:hidden border-white/20 hover:bg-white/5">
          View All Courses
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </section>
  );
}
