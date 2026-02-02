import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Award, Target, Users, Heart, Clock, Dumbbell } from "lucide-react";
import gymInterior from "@/assets/gym-interior.jpg";
import heroGym from "@/assets/hero-gym.jpg";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "Every program is designed with measurable outcomes in mind. We track your progress and adapt your training to ensure you hit your goals.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "We've built a supportive, inclusive community where everyone—from beginners to athletes—feels welcome and motivated.",
  },
  {
    icon: Heart,
    title: "Holistic Wellness",
    description: "Fitness is more than physical. We focus on mental health, nutrition, and recovery to help you thrive in all aspects of life.",
  },
  {
    icon: Award,
    title: "Expert Guidance",
    description: "Our certified trainers bring years of experience and continuous education to provide you with the best coaching possible.",
  },
];

const milestones = [
  { year: "2010", title: "Founded", description: "Started as a small 2,000 sq ft gym with a vision" },
  { year: "2014", title: "Expansion", description: "Moved to our current 15,000 sq ft facility" },
  { year: "2018", title: "24/7 Access", description: "Introduced round-the-clock member access" },
  { year: "2021", title: "5,000 Members", description: "Reached 5,000 active members milestone" },
  { year: "2024", title: "Award Winning", description: "Named Best Gym in the City" },
];

const About = () => {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroGym} alt="Gym" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>
        <div className="relative section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6">
              Our Story
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              MORE THAN A <span className="gradient-text">GYM</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              For over 15 years, Forge Fitness has been transforming lives through fitness. 
              We're not just a gym—we're a community dedicated to helping you become the best version of yourself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                OUR <span className="gradient-text">MISSION</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Forge Fitness was founded on a simple belief: everyone deserves access to world-class 
                fitness facilities and expert guidance. Our founder, Marcus Johnson, started this journey 
                in a small basement gym with just a few clients and a big dream.
              </p>
              <p className="text-muted-foreground text-lg mb-6">
                Today, we've grown into a premier fitness destination, but our core values remain 
                unchanged. We believe in building strength—not just in muscles, but in character, 
                confidence, and community.
              </p>
              <p className="text-muted-foreground text-lg">
                Every member who walks through our doors becomes part of the Forge family. 
                We celebrate every milestone, support through every struggle, and push each 
                other to achieve what once seemed impossible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img src={gymInterior} alt="Gym Interior" className="rounded-2xl" />
              <div className="absolute -bottom-8 -left-8 glass-card rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                    <Clock className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-bold">15+</div>
                    <div className="text-muted-foreground">Years of Excellence</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background orange-glow">
        <div className="section-container">
          <SectionHeading
            badge="Our Values"
            title="WHAT DRIVES"
            highlight="US"
            description="Our core values guide everything we do at Forge Fitness."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-8 flex gap-6"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <SectionHeading
            badge="Our Journey"
            title="MILESTONES &"
            highlight="GROWTH"
          />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="glass-card rounded-2xl p-6 inline-block">
                      <div className="font-display text-3xl font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="font-display text-xl font-bold mb-1">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 bg-primary rounded-full shrink-0 relative z-10" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facility Highlights */}
      <section className="py-24 bg-background">
        <div className="section-container">
          <SectionHeading
            badge="Our Facility"
            title="STATE-OF-THE-ART"
            highlight="EQUIPMENT"
            description="Over 15,000 square feet of premium fitness space designed for your success."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Dumbbell, value: "200+", label: "Machines & Equipment" },
              { icon: Users, value: "4", label: "Group Fitness Studios" },
              { icon: Heart, value: "2", label: "Recovery Zones" },
              { icon: Clock, value: "24/7", label: "Member Access" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <item.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-display text-3xl font-bold mb-1">{item.value}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
