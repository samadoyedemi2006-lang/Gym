import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Check, X, Star } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: 29,
    period: "month",
    description: "Perfect for getting started",
    popular: false,
    features: [
      { name: "24/7 Gym Access", included: true },
      { name: "Locker Room Access", included: true },
      { name: "Free WiFi", included: true },
      { name: "Group Classes", included: false },
      { name: "Personal Training Sessions", included: false },
      { name: "Nutrition Coaching", included: false },
      { name: "Spa & Recovery Zone", included: false },
      { name: "Guest Passes", included: false },
    ],
  },
  {
    name: "Pro",
    price: 59,
    period: "month",
    description: "Most popular choice",
    popular: true,
    features: [
      { name: "24/7 Gym Access", included: true },
      { name: "Locker Room Access", included: true },
      { name: "Free WiFi", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "2 Personal Training Sessions/mo", included: true },
      { name: "Basic Nutrition Guidance", included: true },
      { name: "Spa & Recovery Zone", included: false },
      { name: "Guest Passes (2/mo)", included: true },
    ],
  },
  {
    name: "Elite",
    price: 99,
    period: "month",
    description: "Complete fitness experience",
    popular: false,
    features: [
      { name: "24/7 Gym Access", included: true },
      { name: "Locker Room Access", included: true },
      { name: "Free WiFi", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "4 Personal Training Sessions/mo", included: true },
      { name: "Full Nutrition Coaching", included: true },
      { name: "Spa & Recovery Zone", included: true },
      { name: "Unlimited Guest Passes", included: true },
    ],
  },
];

const additionalPlans = [
  { name: "3 Months", discount: "10% off", basicPrice: 78, proPrice: 159, elitePrice: 267 },
  { name: "6 Months", discount: "15% off", basicPrice: 148, proPrice: 301, elitePrice: 505 },
  { name: "12 Months", discount: "20% off", basicPrice: 278, proPrice: 566, elitePrice: 950 },
];

const Pricing = () => {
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
              Membership Plans
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              INVEST IN <span className="gradient-text">YOURSELF</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Choose the plan that fits your lifestyle. All memberships include 24/7 access 
              and no long-term contracts required.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-background orange-glow">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card rounded-3xl p-8 relative ${
                  plan.popular ? "border-primary ring-2 ring-primary/20" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      <Star className="w-4 h-4 fill-current" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-muted-foreground text-xl">$</span>
                    <span className="font-display text-6xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-primary shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground/50 shrink-0" />
                      )}
                      <span className={feature.included ? "" : "text-muted-foreground/50"}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.popular ? "default" : "outline"}
                  className="w-full"
                  size="lg"
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Long-term Plans */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <SectionHeading
            badge="Save More"
            title="LONG-TERM"
            highlight="SAVINGS"
            description="Commit to your fitness journey and save with our multi-month plans."
          />

          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="grid grid-cols-4 bg-secondary/50 p-4 font-semibold">
                <div>Duration</div>
                <div className="text-center">Basic</div>
                <div className="text-center">Pro</div>
                <div className="text-center">Elite</div>
              </div>
              {additionalPlans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="grid grid-cols-4 p-4 border-t border-border items-center"
                >
                  <div>
                    <div className="font-semibold">{plan.name}</div>
                    <div className="text-sm text-primary">{plan.discount}</div>
                  </div>
                  <div className="text-center">
                    <span className="font-display text-xl font-bold">${plan.basicPrice}</span>
                  </div>
                  <div className="text-center">
                    <span className="font-display text-xl font-bold">${plan.proPrice}</span>
                  </div>
                  <div className="text-center">
                    <span className="font-display text-xl font-bold">${plan.elitePrice}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="section-container">
          <SectionHeading
            badge="FAQ"
            title="COMMON"
            highlight="QUESTIONS"
          />

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "Can I cancel my membership anytime?",
                a: "Yes! All our monthly plans are no-contract. You can cancel anytime with 30 days notice.",
              },
              {
                q: "Do you offer a free trial?",
                a: "Absolutely! We offer a free 3-day trial for all new members. Book your trial through our contact page.",
              },
              {
                q: "What's included in personal training sessions?",
                a: "Each session is 60 minutes with a certified trainer, including workout programming, form correction, and progress tracking.",
              },
              {
                q: "Can I freeze my membership?",
                a: "Yes, you can freeze your membership for up to 3 months per year for medical reasons or travel.",
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className="font-display text-lg font-bold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 md:p-16 text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              READY TO <span className="gradient-text">JOIN?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Start your fitness journey today. Sign up now or book a free tour of our facility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero">Sign Up Now</Button>
              <Link to="/contact">
                <Button variant="heroOutline">Book Free Tour</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
