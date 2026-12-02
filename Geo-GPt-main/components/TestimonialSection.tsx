"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, Globe2, Map as MapIcon, Database } from 'lucide-react';

type Testimonial = {
  id: string;
  name: string;
  role: string;
  organization: string;
  content: string;
  rating: number;
  icon: any;
};

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Sarah Jenkins",
    role: "Senior Environmental Researcher",
    organization: "Global Eco Institute",
    content: "GeoGPT has completely transformed how we process satellite imagery. What used to take our team days of manual classification now happens in minutes through natural language queries. It's revolutionary for climate research.",
    rating: 5,
    icon: Globe2
  },
  {
    id: "2",
    name: "Mark Henderson",
    role: "Urban Planning Lead",
    organization: "Metro City Council",
    content: "The ability to upload a QGIS project and immediately ask questions about zoning density and infrastructure bottlenecks is a game-changer. Our public presentations are much more data-driven now.",
    rating: 5,
    icon: MapIcon
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    role: "GIS Developer",
    organization: "SpatialTech Solutions",
    content: "Integrating GeoGPT's API into our custom dashboards was seamless. The deterministic engine provides the accuracy my clients demand, while the AI interface makes it accessible to non-technical stakeholders.",
    rating: 5,
    icon: Database
  },
  {
    id: "4",
    name: "James Wilson",
    role: "Precision Agriculture Specialist",
    organization: "AgriGrow Systems",
    content: "Analyzing multi-band GeoTIFFs for crop health used to require specialized software. With GeoGPT, I just ask 'show me the NDVI trends for the north sector' and I get a full report instantly.",
    rating: 5,
    icon: Globe2
  },
  {
    id: "5",
    name: "Dr. Chen Wei",
    role: "Hydrology Professor",
    organization: "State University",
    content: "I use GeoGPT in my advanced GIS courses. It allows students to focus on the 'why' of spatial analysis rather than getting bogged down in the 'how' of complex software interfaces. It's the future of GIS education.",
    rating: 5,
    icon: MapIcon
  },
  {
    id: "6",
    name: "Lisa Thompson",
    role: "Disaster Response Coordinator",
    organization: "Red Cross International",
    content: "During rapid assessment phases, speed is everything. GeoGPT helps us identify affected building footprints from post-event imagery faster than any other tool we've tested. It saves lives.",
    rating: 5,
    icon: Database
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={i < rating
            ? "h-3.5 w-3.5 fill-black text-black"
            : "h-3.5 w-3.5 fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
};

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <Card className="border border-gray-100 shadow-sm bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500 rounded-2xl overflow-hidden group">
      <CardContent className="p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="p-2.5 rounded-xl bg-gray-50 text-gray-400 group-hover:bg-black group-hover:text-white transition-colors duration-500">
            <testimonial.icon className="h-5 w-5" />
          </div>
          <StarRating rating={testimonial.rating} />
        </div>

        <p className="text-gray-600 mb-8 leading-relaxed text-[15px] italic">
          "{testimonial.content}"
        </p>

        <div className="flex items-center gap-4 pt-6 border-t border-gray-50">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-black font-medium text-xs border border-gray-200">
            {testimonial.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 text-sm">
              {testimonial.name}
            </h4>
            <p className="text-gray-500 text-[11px] uppercase tracking-wider font-medium">
              {testimonial.role} • {testimonial.organization}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40">
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gray-50 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-gray-50 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-4">
            User Stories
          </h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-black mb-6">
            Trusted by the world's leading <span className="text-gray-400 italic">Spatial Experts</span>
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            From environmental researchers to urban planners, GeoGPT is the preferred
            choice for professionals who demand accuracy and speed in their spatial analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        {/* Trust Bar */}
        <div className="mt-24 pt-12 border-t border-gray-100 flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="text-xl font-bold tracking-tighter text-gray-900">GLOBAL ECO</div>
          <div className="text-xl font-bold tracking-tighter text-gray-900">METRO COUNCIL</div>
          <div className="text-xl font-bold tracking-tighter text-gray-900">SPATIAL TECH</div>
          <div className="text-xl font-bold tracking-tighter text-gray-900">AGRIGROW</div>
          <div className="text-xl font-bold tracking-tighter text-gray-900">STATE UNIV</div>
        </div>
      </div>
    </section>
  );
}