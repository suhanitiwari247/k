import { Navbar } from "@/components/Navbar";
import { DashboardWidget } from "@/components/DashboardWidget";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Calendar,
  BookOpen,
  TrendingUp,
  Clock,
  MapPin,
  ChevronRight,
  Plus,
} from "lucide-react";

const Dashboard = () => {
  const announcements = [
    {
      title: "Semester Exam Schedule Released",
      time: "2 hours ago",
      priority: "high",
    },
    {
      title: "Library Extended Hours This Week",
      time: "5 hours ago",
      priority: "medium",
    },
    {
      title: "New AI Workshop Registration Open",
      time: "1 day ago",
      priority: "low",
    },
  ];

  const schedule = [
    {
      time: "09:00 AM",
      subject: "Data Structures",
      room: "Lab 301",
      type: "Lab",
    },
    {
      time: "11:00 AM",
      subject: "Machine Learning",
      room: "Room 205",
      type: "Lecture",
    },
    {
      time: "02:00 PM",
      subject: "Web Development",
      room: "Lab 401",
      type: "Lab",
    },
  ];

  const liveStatus = [
    { location: "Central Library", occupancy: 85, status: "busy" },
    { location: "Main Canteen", occupancy: 45, status: "normal" },
    { location: "Computer Lab 1", occupancy: 92, status: "full" },
    { location: "Study Hall A", occupancy: 30, status: "available" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Welcome back, Student!</h1>
            <p className="text-muted-foreground text-lg">
              Here's what's happening on campus today
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Announcements & Schedule */}
            <div className="lg:col-span-2 space-y-6">
              {/* Announcements */}
              <DashboardWidget
                icon={Bell}
                title="Recent Announcements"
                action={
                  <Button variant="ghost" size="sm">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                }
              >
                <div className="space-y-3">
                  {announcements.map((announcement) => (
                    <div
                      key={announcement.title}
                      className="p-4 rounded-xl bg-muted/50 hover:bg-muted/70 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{announcement.title}</h4>
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            {announcement.time}
                          </p>
                        </div>
                        <Badge
                          variant={
                            announcement.priority === "high"
                              ? "destructive"
                              : announcement.priority === "medium"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {announcement.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </DashboardWidget>

              {/* Today's Schedule */}
              <DashboardWidget icon={Calendar} title="Today's Schedule">
                <div className="space-y-3">
                  {schedule.map((item) => (
                    <div
                      key={item.time}
                      className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
                    >
                      <div className="text-center min-w-[80px]">
                        <p className="font-semibold text-primary">{item.time}</p>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.subject}</h4>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {item.room}
                        </p>
                      </div>
                      <Badge variant="outline">{item.type}</Badge>
                    </div>
                  ))}
                </div>
              </DashboardWidget>
            </div>

            {/* Right Column - Quick Actions & Live Status */}
            <div className="space-y-6">
              {/* Quick Booking */}
              <DashboardWidget icon={BookOpen} title="Quick Booking">
                <div className="space-y-2">
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Book Study Room
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Reserve Lab Equipment
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Book Sports Facility
                  </Button>
                </div>
              </DashboardWidget>

              {/* Campus Live Status */}
              <DashboardWidget icon={TrendingUp} title="Campus Live Status">
                <div className="space-y-3">
                  {liveStatus.map((item) => (
                    <div
                      key={item.location}
                      className="p-3 rounded-lg bg-muted/50 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{item.location}</span>
                        <StatusBadge
                          status={
                            item.status === "full"
                              ? "live"
                              : item.status === "busy"
                              ? "active"
                              : "online"
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Occupancy</span>
                          <span>{item.occupancy}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              item.occupancy > 80
                                ? "bg-destructive"
                                : item.occupancy > 50
                                ? "bg-primary"
                                : "bg-accent"
                            }`}
                            style={{ width: `${item.occupancy}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </DashboardWidget>

              {/* Stats Card */}
              <div className="glass rounded-2xl p-6 space-y-4">
                <h3 className="font-semibold text-lg">Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Study Streak</span>
                    <span className="font-bold text-2xl gradient-text">7 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Badges Earned</span>
                    <span className="font-bold text-2xl gradient-text">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Resources Booked</span>
                    <span className="font-bold text-2xl gradient-text">24</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
