"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  { src: "/venue.png", category: "Weddings", title: "Rustic Romance" },
  { src: "/cuisine.png", category: "Catering", title: "Farm-to-Table Experience" },
  { src: "/catering.png", category: "Spaces", title: "Glasshouse Garden" },
  { src: "/hero.png", category: "Weddings", title: "Wildflower Terrace" },
];

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Weddings", "Catering", "Spaces"];

  const filteredPhotos = activeCategory === "All" 
    ? photos 
    : photos.filter(p => p.category === activeCategory);

  return (
    <div className="w-full py-24 bg-surface-high">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="font-sans text-[10px] tracking-[0.2em] text-gold uppercase font-bold mb-4 block">Lookbook</span>
            <h2 className="font-newsreader italic text-4xl md:text-5xl font-bold text-forest">
              자연과 이국적 감성이<br/>만나는 포토 스팟
            </h2>
          </div>
          
          <div className="flex gap-4 mt-8 md:mt-0 overflow-x-auto pb-2 border-b border-border w-full md:w-auto">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs uppercase tracking-widest pb-2 whitespace-nowrap transition-colors ${activeCategory === cat ? 'text-forest font-bold border-b-2 border-forest' : 'text-muted hover:text-forest'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo, i) => (
            <div key={i} className="relative aspect-[4/5] group overflow-hidden cursor-pointer bg-cream">
              <Image 
                src={photo.src} 
                alt={photo.title}
                fill 
                className="object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="font-sans text-[10px] uppercase tracking-widest text-gold block mb-1 font-bold">{photo.category}</span>
                <span className="font-newsreader italic text-white text-xl">{photo.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
