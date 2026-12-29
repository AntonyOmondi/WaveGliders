import { User, Users, Waves } from 'lucide-react';

// Training packages shown on the cards, in the quiz and in the booking form.
export const PACKAGES = [
  {
    id: 1,
    icon: User,
    badge: "Adults · 1-on-1",
    title: "Adult Individual Coaching",
    description: "Personalized sessions tailored to your goals, pace, and ability — perfect for adults who want focused, high-impact training.",
    options: [
      { label: "Single Session", price: "2,000", note: "Ideal for trial or tune-up sessions." },
      { label: "4-Session Pack", price: "7,000", note: "Build consistency, improve technique, and gain confidence." },
      { label: "15-Session Pack", price: "20,000", note: "Our best value — long-term progress and noticeable transformation.", best: true }
    ],
    perks: [
      "Learn to swim with confidence",
      "Boost fitness through low-impact, full-body workouts",
      "Better mobility, therapy, or mental clarity",
      "Train smart for Masters competitions"
    ],
    monthly: { price: "15,000", unit: "month", text: "Prefer ongoing support and routine without counting sessions?" }
  },
  {
    id: 2,
    icon: Waves,
    badge: "All Ages · 1-on-1",
    title: "Individual Swimmer Packages",
    description: "One-on-one coaching for every swimmer, from learn-to-swim to advanced competitive training.",
    options: [
      { label: "Single Session", price: "2,000" },
      { label: "4 Sessions", price: "6,500", note: "Junior rate. Adults: Ksh. 7,000.", juniorOnly: true },
      { label: "12 Sessions", price: "19,500" }
    ],
    perks: [
      "Undivided coaching attention",
      "Faster progress and better technique"
    ],
    monthly: { price: "15,000", unit: "month", text: "Monthly Unlimited Sessions — best value if you're serious about improving faster." }
  },
  {
    id: 3,
    icon: Users,
    badge: "2+ Swimmers",
    title: "Group Packages",
    description: "Train with friends, siblings, or teammates and stay motivated together.",
    options: [
      { label: "Single Session", price: "1,500", unit: "person" },
      { label: "4 Sessions", price: "5,000", unit: "person" },
      { label: "9 Sessions", price: "10,000", unit: "person" },
      { label: "12 Sessions", price: "13,500", unit: "person" }
    ],
    perks: [
      "Perfect for consistent training and shared progress"
    ],
    monthly: { price: "15,000", unit: "person / month", text: "Monthly Unlimited Sessions for the whole crew." }
  }
];
