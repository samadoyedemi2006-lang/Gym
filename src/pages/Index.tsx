import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { ArrowRight, Dumbbell, Heart, Flame, Users, Target, Award, Star } from "lucide-react";

import gymInterior from "@/assets/gym-interior.jpg";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import classHiit from "@/assets/class-hiit.jpg";
import classYoga from "@/assets/class-yoga.jpg";
import classCrossfit from "@/assets/class-crossfit.jpg";

const services = [
  {
    icon: Dumbbell,
    title: "Personal Training",
    description: "One-on-one sessions with certified trainers tailored to your specific goals and fitness level.",
  },
  {
    icon: Flame,
    title: "HIIT Classes",
    description: "High-intensity interval training to maximize calorie burn and boost your metabolism.",
  },
  {
    icon: Heart,
    title: "Yoga & Wellness",
    description: "Find balance and flexibility with our range of yoga and mindfulness classes.",
  },
  {
    icon: Target,
    title: "Weight Loss",
    description: "Comprehensive programs combining nutrition guidance and effective workout routines.",
  },
  {
    icon: Users,
    title: "Group Classes",
    description: "Energetic group sessions including spin, boxing, dance, and functional training.",
  },
  {
    icon: Award,
    title: "Bodybuilding",
    description: "Specialized programs for muscle building and physique development.",
  },
];

const trainers = [
  { name: "Marcus Johnson", specialty: "Strength & Conditioning", image: trainer1 },
  { name: "Sarah Mitchell", specialty: "HIIT & Cardio", image: trainer2 },
  { name: "David Chen", specialty: "Bodybuilding", image: trainer3 },
];

const testimonials = [
  {
    name: "Jennifer K.",
    text: "Forge Fitness completely transformed my life. Lost 30 lbs in 4 months with their amazing trainers!",
    rating: 5,
    result: "-30 lbs",
  },
  {
    name: "Michael T.",
    text: "The community here is incredible. Best gym I've ever been a member of. 24/7 access is a game-changer.",
    rating: 5,
    result: "+15 lbs muscle",
  },
  {
    name: "Amanda R.",
    text: "Professional trainers, clean facilities, and amazing classes. Worth every penny of my membership.",
    rating: 5,
    result: "Marathon Ready",
  },
];

const Index = () => {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="py-24 bg-background orange-glow">
        <div className="section-container">
          <SectionHeading
            badge="Our Programs"
            title="TRAIN LIKE A"
            highlight="CHAMPION"
            description="From personal training to group classes, we offer a variety of programs designed to help you reach your fitness goals."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-8 hover:border-primary/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link to="/services">
              <Button variant="default" size="lg">
                View All Programs <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                badge="About Us"
                title="MORE THAN A"
                highlight="GYM"
                centered={false}
                description="Founded in 2010, Forge Fitness has grown from a small local gym to a premier fitness destination. We believe fitness is about more than just physical transformation—it's about building confidence, community, and a lifestyle."
              />
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="font-display text-4xl font-bold text-primary mb-2">15+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-primary mb-2">5,000+</div>
                  <div className="text-muted-foreground">Happy Members</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-primary mb-2">10+</div>
                  <div className="text-muted-foreground">Expert Trainers</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-primary mb-2">50+</div>
                  <div className="text-muted-foreground">Classes Weekly</div>
                </div>
              </div>
              <Link to="/about">
                <Button variant="default" size="lg">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src={gymInterior}
                alt="Forge Fitness Interior"
                className="rounded-2xl w-full"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background/80 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Class Preview Gallery */}
      <section className="py-24 bg-background">
        <div className="section-container">
          <SectionHeading
            badge="Our Classes"
            title="FIND YOUR"
            highlight="PERFECT FIT"
            description="Explore our diverse range of classes designed for all fitness levels."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { image: classHiit, title: "HIIT Training", time: "45 min" },
              { image: classYoga, title: "Yoga Flow", time: "60 min" },
              { image: classCrossfit, title: "CrossFit", time: "50 min" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group overflow-hidden rounded-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-primary text-sm font-semibold mb-1">{item.time}</div>
                  <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link to="/schedule">
              <Button variant="default" size="lg">
                View Full Schedule <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <SectionHeading
            badge="Our Team"
            title="MEET YOUR"
            highlight="COACHES"
            description="Our certified trainers are dedicated to helping you achieve your fitness goals."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers.map((trainer, i) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-display text-xl font-bold mb-1">{trainer.name}</h3>
                <p className="text-primary">{trainer.specialty}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link to="/trainers">
              <Button variant="default" size="lg">
                View All Trainers <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background orange-glow">
        <div className="section-container">
          <SectionHeading
            badge="Testimonials"
            title="SUCCESS"
            highlight="STORIES"
            description="Hear from our members who have transformed their lives at Forge Fitness."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-8"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-primary">{testimonial.result}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                READY TO <span className="gradient-text">TRANSFORM?</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Start your fitness journey today with a free trial. No commitment, no pressure—just results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/pricing">
                  <Button variant="hero">Join Now</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="heroOutline">Book Free Trial</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Index;
