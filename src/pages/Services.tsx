import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Dumbbell, Flame, Heart, Target, Users, Award, Zap, Timer, ArrowRight, Check } from "lucide-react";

import personalTraining from "@/assets/personal-training.jpg";
import classHiit from "@/assets/class-hiit.jpg";
import classYoga from "@/assets/class-yoga.jpg";
import classCrossfit from "@/assets/class-crossfit.jpg";

const services = [
  {
    icon: Dumbbell,
    title: "Personal Training",
    description: "Get personalized attention and customized workout plans designed specifically for your goals, fitness level, and schedule.",
    benefits: ["Customized workout plans", "Nutrition guidance", "Progress tracking", "Flexible scheduling"],
    image: personalTraining,
    forWho: "Perfect for beginners or anyone wanting dedicated guidance",
  },
  {
    icon: Flame,
    title: "HIIT Classes",
    description: "High-intensity interval training sessions that maximize calorie burn and boost your metabolism in just 45 minutes.",
    benefits: ["Maximum calorie burn", "Improved endurance", "Group motivation", "Varied workouts"],
    image: classHiit,
    forWho: "Great for those short on time but big on results",
  },
  {
    icon: Heart,
    title: "Yoga & Wellness",
    description: "Find balance, flexibility, and inner peace with our range of yoga classes from gentle flow to power yoga.",
    benefits: ["Increased flexibility", "Stress reduction", "Better posture", "Mind-body connection"],
    image: classYoga,
    forWho: "Ideal for all levels seeking balance and recovery",
  },
  {
    icon: Zap,
    title: "CrossFit",
    description: "Functional fitness training that combines weightlifting, cardio, and gymnastics for complete body conditioning.",
    benefits: ["Full-body conditioning", "Strength gains", "Community support", "Scalable workouts"],
    image: classCrossfit,
    forWho: "For those who love challenging, varied workouts",
  },
  {
    icon: Target,
    title: "Weight Loss Programs",
    description: "Comprehensive programs combining nutrition coaching, cardio training, and strength work for sustainable weight loss.",
    benefits: ["Personalized meal plans", "Regular check-ins", "Cardio & strength mix", "Lifestyle coaching"],
    image: personalTraining,
    forWho: "Designed for anyone on a weight loss journey",
  },
  {
    icon: Award,
    title: "Bodybuilding",
    description: "Specialized programs focused on muscle hypertrophy, physique development, and competition prep.",
    benefits: ["Muscle building focus", "Posing coaching", "Competition prep", "Supplement guidance"],
    image: personalTraining,
    forWho: "For serious lifters and aspiring competitors",
  },
];

const additionalServices = [
  { icon: Users, title: "Group Fitness", description: "Spin, boxing, dance, and more" },
  { icon: Timer, title: "Circuit Training", description: "Full-body station workouts" },
  { icon: Heart, title: "Cardio Zone", description: "Treadmills, bikes, ellipticals" },
  { icon: Dumbbell, title: "Free Weights", description: "Complete dumbbell & barbell selection" },
];

const Services = () => {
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
              Our Programs
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              TRAIN LIKE A <span className="gradient-text">CHAMPION</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              From personal training to group classes, we offer programs designed for every 
              fitness level and goal. Find the perfect fit for your journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-background">
        <div className="section-container space-y-24">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold">{service.title}</h2>
                </div>
                <p className="text-muted-foreground text-lg mb-6">{service.description}</p>
                <div className="space-y-3 mb-6">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
                <p className="text-primary font-medium mb-6">{service.forWho}</p>
                <Link to="/pricing">
                  <Button variant="default" size="lg">
                    Get Started <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-2xl w-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <SectionHeading
            badge="More Options"
            title="ADDITIONAL"
            highlight="AMENITIES"
            description="Beyond our core programs, enjoy access to premium facilities and equipment."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background orange-glow">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 md:p-16 text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              NOT SURE WHERE TO <span className="gradient-text">START?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Book a free consultation with one of our trainers. We'll help you find the perfect 
              program for your goals and fitness level.
            </p>
            <Link to="/contact">
              <Button variant="hero">Book Free Consultation</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Services;
