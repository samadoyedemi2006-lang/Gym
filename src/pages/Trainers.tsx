import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Instagram, Award, ArrowRight } from "lucide-react";

import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import trainer4 from "@/assets/trainer-4.jpg";

const trainers = [
  {
    name: "Marcus Johnson",
    role: "Head Coach & Founder",
    specialty: "Strength & Conditioning",
    certifications: ["NASM-CPT", "CSCS", "CrossFit L3"],
    bio: "15+ years of experience in strength training and athletic performance. Former college athlete and competition powerlifter.",
    image: trainer1,
    instagram: "@marcus_forge",
  },
  {
    name: "Sarah Mitchell",
    role: "Senior Trainer",
    specialty: "HIIT & Cardio",
    certifications: ["ACE-CPT", "Les Mills Certified", "TRX"],
    bio: "Specialist in high-intensity training with a passion for helping clients achieve rapid transformations.",
    image: trainer2,
    instagram: "@sarah_hiit",
  },
  {
    name: "David Chen",
    role: "Bodybuilding Coach",
    specialty: "Muscle Building & Physique",
    certifications: ["ISSA-CPT", "NPC Judge", "Sports Nutrition"],
    bio: "Competition prep specialist and former NPC competitor. Expert in hypertrophy training and contest preparation.",
    image: trainer3,
    instagram: "@david_physique",
  },
  {
    name: "Emma Williams",
    role: "Yoga & Wellness Coach",
    specialty: "Yoga & Recovery",
    certifications: ["RYT-500", "Mobility Specialist", "Meditation Coach"],
    bio: "Certified yoga instructor focused on flexibility, recovery, and mind-body connection. 10+ years teaching experience.",
    image: trainer4,
    instagram: "@emma_wellness",
  },
];

const Trainers = () => {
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
              Our Team
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              MEET YOUR <span className="gradient-text">COACHES</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our certified trainers bring passion, expertise, and dedication to help you 
              achieve your fitness goals. Get to know the team behind Forge Fitness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-24 bg-background">
        <div className="section-container">
          <div className="space-y-24">
            {trainers.map((trainer, i) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative group">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="rounded-2xl w-full aspect-square object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                      <a
                        href="#"
                        className="flex items-center gap-2 bg-foreground/90 text-background px-4 py-2 rounded-full"
                      >
                        <Instagram className="w-5 h-5" />
                        {trainer.instagram}
                      </a>
                    </div>
                  </div>
                </div>

                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="text-primary text-sm font-semibold mb-2">{trainer.role}</div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold mb-2">{trainer.name}</h2>
                  <p className="text-xl text-primary mb-6">{trainer.specialty}</p>
                  <p className="text-muted-foreground text-lg mb-6">{trainer.bio}</p>

                  <div className="mb-6">
                    <div className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      Certifications
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="px-3 py-1 bg-secondary rounded-full text-sm"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link to="/contact">
                    <Button variant="default" size="lg">
                      Book Session with {trainer.name.split(" ")[0]} <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 md:p-16 text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              WANT TO JOIN OUR <span className="gradient-text">TEAM?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              We're always looking for passionate, certified trainers to join the Forge family. 
              If you're dedicated to helping others transform their lives, we want to hear from you.
            </p>
            <Link to="/contact">
              <Button variant="hero">Apply Now</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Trainers;
