import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Clock, User, Download } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const classTypes = ["All", "HIIT", "Yoga", "CrossFit", "Spin", "Boxing", "Strength"];

const schedule = [
  // Monday
  { day: "Monday", time: "6:00 AM", class: "Morning HIIT", trainer: "Sarah M.", duration: "45 min", type: "HIIT" },
  { day: "Monday", time: "8:00 AM", class: "Power Yoga", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  { day: "Monday", time: "12:00 PM", class: "Lunch Burn", trainer: "Marcus J.", duration: "30 min", type: "HIIT" },
  { day: "Monday", time: "5:30 PM", class: "CrossFit WOD", trainer: "David C.", duration: "50 min", type: "CrossFit" },
  { day: "Monday", time: "7:00 PM", class: "Evening Spin", trainer: "Sarah M.", duration: "45 min", type: "Spin" },
  
  // Tuesday
  { day: "Tuesday", time: "6:00 AM", class: "Strength Basics", trainer: "Marcus J.", duration: "60 min", type: "Strength" },
  { day: "Tuesday", time: "9:00 AM", class: "Gentle Flow Yoga", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  { day: "Tuesday", time: "12:00 PM", class: "Boxing Fundamentals", trainer: "David C.", duration: "45 min", type: "Boxing" },
  { day: "Tuesday", time: "5:30 PM", class: "HIIT Circuit", trainer: "Sarah M.", duration: "45 min", type: "HIIT" },
  { day: "Tuesday", time: "7:00 PM", class: "Yoga Flow", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  
  // Wednesday
  { day: "Wednesday", time: "6:00 AM", class: "CrossFit Open", trainer: "David C.", duration: "50 min", type: "CrossFit" },
  { day: "Wednesday", time: "8:00 AM", class: "Power Yoga", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  { day: "Wednesday", time: "12:00 PM", class: "Lunch HIIT", trainer: "Sarah M.", duration: "30 min", type: "HIIT" },
  { day: "Wednesday", time: "5:30 PM", class: "Strength Training", trainer: "Marcus J.", duration: "60 min", type: "Strength" },
  { day: "Wednesday", time: "7:00 PM", class: "Spin Class", trainer: "Sarah M.", duration: "45 min", type: "Spin" },
  
  // Thursday
  { day: "Thursday", time: "6:00 AM", class: "Morning HIIT", trainer: "Sarah M.", duration: "45 min", type: "HIIT" },
  { day: "Thursday", time: "9:00 AM", class: "Restorative Yoga", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  { day: "Thursday", time: "12:00 PM", class: "Boxing Cardio", trainer: "David C.", duration: "45 min", type: "Boxing" },
  { day: "Thursday", time: "5:30 PM", class: "CrossFit WOD", trainer: "David C.", duration: "50 min", type: "CrossFit" },
  { day: "Thursday", time: "7:00 PM", class: "Strength & Conditioning", trainer: "Marcus J.", duration: "60 min", type: "Strength" },
  
  // Friday
  { day: "Friday", time: "6:00 AM", class: "HIIT Burn", trainer: "Sarah M.", duration: "45 min", type: "HIIT" },
  { day: "Friday", time: "8:00 AM", class: "Yoga Flow", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  { day: "Friday", time: "12:00 PM", class: "Lunch Strength", trainer: "Marcus J.", duration: "45 min", type: "Strength" },
  { day: "Friday", time: "5:00 PM", class: "Friday Spin Party", trainer: "Sarah M.", duration: "60 min", type: "Spin" },
  
  // Saturday
  { day: "Saturday", time: "8:00 AM", class: "Weekend Warrior HIIT", trainer: "Sarah M.", duration: "60 min", type: "HIIT" },
  { day: "Saturday", time: "10:00 AM", class: "CrossFit Community", trainer: "David C.", duration: "60 min", type: "CrossFit" },
  { day: "Saturday", time: "12:00 PM", class: "Power Yoga", trainer: "Emma W.", duration: "75 min", type: "Yoga" },
  
  // Sunday
  { day: "Sunday", time: "9:00 AM", class: "Sunday Stretch", trainer: "Emma W.", duration: "60 min", type: "Yoga" },
  { day: "Sunday", time: "11:00 AM", class: "Strength Sunday", trainer: "Marcus J.", duration: "60 min", type: "Strength" },
];

const typeColors: Record<string, string> = {
  HIIT: "bg-red-500/20 text-red-400",
  Yoga: "bg-green-500/20 text-green-400",
  CrossFit: "bg-orange-500/20 text-orange-400",
  Spin: "bg-blue-500/20 text-blue-400",
  Boxing: "bg-purple-500/20 text-purple-400",
  Strength: "bg-yellow-500/20 text-yellow-400",
};

const Schedule = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [selectedType, setSelectedType] = useState("All");

  const filteredSchedule = schedule.filter((item) => {
    const dayMatch = item.day === selectedDay;
    const typeMatch = selectedType === "All" || item.type === selectedType;
    return dayMatch && typeMatch;
  });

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
              Class Schedule
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              FIND YOUR <span className="gradient-text">CLASS</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Over 50 classes per week across all fitness levels. Find the perfect class for your schedule.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-24 bg-background">
        <div className="section-container">
          {/* Day Selector */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedDay === day
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {classTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedType === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Schedule Grid */}
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredSchedule.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No classes found for the selected filters.
              </div>
            ) : (
              filteredSchedule.map((item, i) => (
                <motion.div
                  key={`${item.day}-${item.time}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card rounded-xl p-6 flex flex-col md:flex-row md:items-center gap-4 justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-center">
                      <div className="font-display text-xl font-bold">{item.time}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display text-lg font-bold">{item.class}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${typeColors[item.type]}`}>
                          {item.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {item.trainer}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {item.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Book Class
                  </Button>
                </motion.div>
              ))
            )}
          </div>

          {/* Download Button */}
          <div className="text-center mt-12">
            <Button variant="default" size="lg">
              <Download className="w-4 h-4 mr-2" />
              Download Full Schedule (PDF)
            </Button>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <SectionHeading
            badge="Class Info"
            title="IMPORTANT"
            highlight="DETAILS"
          />

          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Booking Policy",
                content: "Classes can be booked up to 7 days in advance. Please cancel at least 4 hours before class to avoid a late-cancel fee.",
              },
              {
                title: "What to Bring",
                content: "Bring a water bottle, towel, and appropriate workout attire. Yoga mats and equipment are provided.",
              },
              {
                title: "Arrival Time",
                content: "Please arrive 10 minutes before class starts to set up. Late arrivals may not be admitted for safety reasons.",
              },
              {
                title: "Skill Levels",
                content: "All classes welcome all skill levels unless otherwise noted. Our trainers will provide modifications as needed.",
              },
            ].map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className="font-display text-lg font-bold mb-2">{info.title}</h3>
                <p className="text-muted-foreground">{info.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Schedule;
