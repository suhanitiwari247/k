import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Bell,
  Calendar,
  BookOpen,
  MapPin,
  Sparkles,
  MessageSquare,
  Trophy,
  Users,
  Shield,
  Zap,
  Globe,
  Clock,
} from "lucide-react";

const Features = () => {
  const mainFeatures = [
    {
      icon: Bell,
      title: "Real-time Announcements",
      description:
        "Receive instant notifications from administrators. Important updates reach you immediately through push notifications and in-app alerts.",
      badge: "live",
      highlights: ["Push notifications", "Priority alerts", "Read receipts", "Category filters"],
    },
    {
      icon: Calendar,
      title: "Smart Calendar & Scheduling",
      description:
        "Automatically sync your class schedule, assignments, and events. Never miss a deadline with intelligent reminders.",
      badge: "active",
      highlights: ["Auto-sync", "Smart reminders", "Event categorization", "Conflict detection"],
    },
    {
      icon: BookOpen,
      title: "Resource Booking System",
      description:
        "Book study rooms, labs, sports facilities, and equipment effortlessly. Real-time availability and instant confirmation.",
      badge: "active",
      highlights: [
        "Real-time availability",
        "Instant booking",
        "QR code access",
        "Usage history",
      ],
    },
    {
      icon: MapPin,
      title: "Campus Live Status",
      description:
        "See real-time crowd levels at libraries, canteens, and labs. Plan your day around campus traffic.",
      badge: "live",
      highlights: ["Live heatmaps", "Crowd predictions", "Wait time estimates", "Peak hour alerts"],
    },
    {
      icon: Sparkles,
      title: "AI-Powered Assistant",
      description:
        "Get instant answers to campus queries, course information, deadline reminders, and personalized recommendations.",
      badge: "active",
      highlights: [
        "24/7 availability",
        "Natural language",
        "Context-aware",
        "Multi-language support",
      ],
    },
    {
      icon: MessageSquare,
      title: "Forums & Group Chats",
      description:
        "Connect with classmates, join study groups, and participate in campus discussions. Build your academic network.",
      badge: "online",
      highlights: ["Topic-based forums", "Direct messaging", "File sharing", "Moderation tools"],
    },
    {
      icon: Trophy,
      title: "Gamification & Rewards",
      description:
        "Earn badges for participation, maintain learning streaks, and compete on leaderboards. Make learning fun and engaging.",
      badge: "active",
      highlights: [
        "Achievement badges",
        "Daily streaks",
        "Leaderboards",
        "Reward redemption",
      ],
    },
    {
      icon: Users,
      title: "Multi-Role Access",
      description:
        "Tailored experiences for students, faculty, and administrators with role-specific dashboards and permissions.",
      badge: "active",
      highlights: ["Role-based UI", "Custom permissions", "Secure access", "Easy role switching"],
    },
  ];

  const additionalFeatures = [
    {
      icon: Shield,
      title: "Secure & Private",
      description: "End-to-end encryption and strict privacy controls protect your data.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance ensures instant loading and smooth interactions.",
    },
    {
      icon: Globe,
      title: "Multi-Language",
      description: "Support for English, Hindi, and regional languages for wider accessibility.",
    },
    {
      icon: Clock,
      title: "Offline Access",
      description: "PWA technology enables core features to work even without internet.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto">

          {/* Header */}
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold">
              Powerful Features for <br />
              <span className="gradient-text">Modern Campus Life</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to stay organized, connected, and productive throughout your
              academic journey.
            </p>
          </div>

          {/* Main Features */}
          <div className="space-y-8 mb-16">
            {mainFeatures.map((feature) => (
              <GlassCard key={feature.title}>
                <div className="grid md:grid-cols-[auto_1fr] gap-6">
                  <div className="flex flex-col items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <StatusBadge status={feature.badge} />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground text-lg">{feature.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {feature.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Additional Features */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">And Much More...</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalFeatures.map((feature) => (
                <GlassCard key={feature.title} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </GlassCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Features;
