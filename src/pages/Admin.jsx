import { Navbar } from "@/components/Navbar";
import { DashboardWidget } from "@/components/DashboardWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Users,
  BookOpen,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
} from "lucide-react";

const Admin = () => {
  const pendingBookings = [
    { id: 1, user: "John Doe", resource: "Study Room 2A", time: "2:00 PM - 4:00 PM" },
    { id: 2, user: "Jane Smith", resource: "Lab Equipment Set", time: "10:00 AM - 12:00 PM" },
    { id: 3, user: "Mike Johnson", resource: "Conference Hall", time: "3:00 PM - 5:00 PM" },
  ];

  const recentAnnouncements = [
    { title: "Semester Exam Schedule", status: "sent", recipients: 1250 },
    { title: "Library Hours Extended", status: "sent", recipients: 980 },
    { title: "New Workshop Registration", status: "draft", recipients: 0 },
  ];

  const stats = [
    { label: "Active Users", value: "1,234", trend: "+12%", icon: Users },
    { label: "Pending Bookings", value: "23", trend: "+5", icon: BookOpen },
    { label: "Announcements Sent", value: "45", trend: "+8", icon: Bell },
    { label: "System Health", value: "98%", trend: "Excellent", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-lg">Manage campus operations and resources</p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-6 space-y-2">
                <div className="flex items-center justify-between">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <Badge variant="secondary">{stat.trend}</Badge>
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Create Announcement */}
            <div className="lg:col-span-2">
              <DashboardWidget
                icon={Bell}
                title="Create Announcement"
                action={
                  <Button size="sm" className="gradient-bg">
                    <Plus className="w-4 h-4 mr-2" />
                    Publish
                  </Button>
                }
              >
                <div className="space-y-4">
                  <div>
                    <Input placeholder="Announcement Title" className="mb-2" />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Announcement message..."
                      className="min-h-[120px]"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline" className="cursor-pointer">All Students</Badge>
                    <Badge variant="outline" className="cursor-pointer">Faculty</Badge>
                    <Badge variant="outline" className="cursor-pointer">Final Year</Badge>
                    <Badge variant="outline" className="cursor-pointer">+ Add Filter</Badge>
                  </div>
                </div>
              </DashboardWidget>

              {/* Recent Announcements */}
              <div className="mt-6">
                <DashboardWidget icon={Clock} title="Recent Announcements">
                  <div className="space-y-3">
                    {recentAnnouncements.map((announcement) => (
                      <div
                        key={announcement.title}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/50"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{announcement.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {announcement.recipients > 0
                              ? `Sent to ${announcement.recipients} users`
                              : "Draft"}
                          </p>
                        </div>
                        <Badge
                          variant={announcement.status === "sent" ? "default" : "secondary"}
                        >
                          {announcement.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </DashboardWidget>
              </div>
            </div>

            {/* Pending Approvals */}
            <div className="space-y-6">
              <DashboardWidget icon={AlertCircle} title="Pending Approvals">
                <div className="space-y-3">
                  {pendingBookings.map((booking) => (
                    <div key={booking.id} className="p-4 rounded-xl bg-muted/50 space-y-3">
                      <div>
                        <h4 className="font-semibold">{booking.user}</h4>
                        <p className="text-sm text-muted-foreground">{booking.resource}</p>
                        <p className="text-xs text-muted-foreground mt-1">{booking.time}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </DashboardWidget>

              {/* Quick Actions */}
              <DashboardWidget icon={TrendingUp} title="Quick Actions">
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Manage Users
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View All Bookings
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Analytics Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    System Settings
                  </Button>
                </div>
              </DashboardWidget>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
