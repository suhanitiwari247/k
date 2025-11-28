import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { FeatureCard } from "@/components/FeatureCard";
import { Link } from "react-router-dom";
import {
  Bell,
  Calendar,
  MessageSquare,
  MapPin,
  Sparkles,
  Users,
  Trophy,
  BookOpen,
} from "lucide-react";
import heroImage from "@/assets/hero-students.jpg";

const Index = () => {
  const features = [
    {
      icon: Bell,
      title: "Real-time Announcements",
      description: "Instant updates from admin to students, never miss important information.",
    },
    {
      icon: Calendar,
      title: "Smart Calendar",
      description: "Sync your class schedule and never miss a deadline or event.",
    },
    {
      icon: BookOpen,
      title: "Resource Booking",
      description: "Book study rooms, labs, and equipment with just a few clicks.",
    },
    {
      icon: MapPin,
      title: "Campus Live Status",
      description: "Real-time crowd tracking for library, canteen, and labs.",
    },
    {
      icon: Sparkles,
      title: "AI Assistant",
      description: "Smart chatbot to answer all your campus-related queries instantly.",
    },
    {
      icon: MessageSquare,
      title: "Forums & Groups",
      description: "Connect with peers, collaborate on projects, and build community.",
    },
    {
      icon: Trophy,
      title: "Gamification",
      description: "Earn badges, maintain streaks, and compete on leaderboards.",
    },
    {
      icon: Users,
      title: "Multi-role Access",
      description: "Tailored experiences for students, faculty, and administrators.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 mesh-bg">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                One App. <br />
                One Campus. <br />
                <span className="gradient-text">Zero Chaos.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Real-time updates, resource booking, notifications, and collaboration in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/auth">
                  <Button size="lg" className="gradient-bg rounded-full text-lg px-8 hover-glow">
                    Launch App
                  </Button>
                </Link>
                <Link to="/features">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full text-lg px-8 border-2"
                  >
                    Explore Features
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-float">
              <img
                src={heroImage}
                alt="Students collaborating"
                className="rounded-3xl shadow-2xl w-full"
              />
              <div className="absolute -top-4 -right-4 glass rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse-soft" />
                  <span className="font-semibold">500+ Active Users</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Everything You Need,{" "}
              <span className="gradient-text">All in One Place</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Campus Connect brings together all essential tools for a seamless campus experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  gradient={index % 3 === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 mesh-bg">
        <div className="container mx-auto">
          <div className="glass rounded-3xl p-12 text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Ready to Transform Your Campus Experience?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join hundreds of students already using Campus Connect to stay organized and connected.
            </p>
            <Link to="/auth">
              <Button size="lg" className="gradient-bg rounded-full text-lg px-12 hover-glow">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">CC</span>
            </div>
            <span className="text-lg font-bold gradient-text">Campus Connect</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 Campus Connect. Making campus life simpler, one connection at a time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
