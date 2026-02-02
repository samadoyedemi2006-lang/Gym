import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";

import gymInterior from "@/assets/gym-interior.jpg";
import heroGym from "@/assets/hero-gym.jpg";
import classHiit from "@/assets/class-hiit.jpg";
import classYoga from "@/assets/class-yoga.jpg";
import classCrossfit from "@/assets/class-crossfit.jpg";
import personalTraining from "@/assets/personal-training.jpg";

const categories = ["All", "Facility", "Classes", "Events", "Members"];

const galleryItems = [
  { src: gymInterior, category: "Facility", title: "Main Workout Floor" },
  { src: heroGym, category: "Members", title: "Member Training" },
  { src: classHiit, category: "Classes", title: "HIIT Class" },
  { src: classYoga, category: "Classes", title: "Yoga Session" },
  { src: classCrossfit, category: "Classes", title: "CrossFit WOD" },
  { src: personalTraining, category: "Members", title: "Personal Training" },
  { src: gymInterior, category: "Facility", title: "Equipment Zone" },
  { src: classHiit, category: "Events", title: "Group Challenge" },
  { src: classYoga, category: "Classes", title: "Morning Yoga" },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6">
              Gallery
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              SEE OUR <span className="gradient-text">SPACE</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Take a virtual tour of our state-of-the-art facility, classes in action, 
              and our amazing community of members.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-background">
        <div className="section-container">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, i) => (
              <motion.div
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl"
                onClick={() => setSelectedImage(item.src)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                  <span className="text-primary text-sm">{item.category}</span>
                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] object-contain rounded-2xl"
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 text-foreground text-4xl font-light hover:text-primary transition-colors"
          >
            ×
          </button>
        </motion.div>
      )}

      {/* Instagram CTA */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <SectionHeading
            badge="Follow Us"
            title="JOIN OUR"
            highlight="COMMUNITY"
            description="Follow us on Instagram for daily motivation, workout tips, and community highlights."
          />
          <div className="text-center">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              @ForgeFitness on Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
