import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Trophy, Target, Edit } from "lucide-react";
import { useInView } from "react-intersection-observer";
import avatarImage from "@/assets/avatar-default.jpg";

const Profile = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Mock user data
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    memberSince: "January 2024",
    totalBookings: 12,
    favoriteSport: "Volleyball",
  };

  const stats = [
    { label: "Total Bookings", value: "12", icon: Calendar, color: "from-primary to-primary-glow" },
    { label: "Courts Played", value: "4", icon: Trophy, color: "from-secondary to-accent" },
    { label: "Hours Trained", value: "24", icon: Target, color: "from-accent to-primary" },
  ];

  const recentActivity = [
    { sport: "Volleyball", date: "Dec 15, 2024", time: "06:00 PM", status: "Completed" },
    { sport: "Football", date: "Dec 12, 2024", time: "05:00 PM", status: "Completed" },
    { sport: "Badminton", date: "Dec 10, 2024", time: "07:00 PM", status: "Completed" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            My Profile
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your account and track your progress
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="glass-card-strong border-border/50">
              <CardContent className="p-8 text-center">
                <div className="relative inline-block mb-4">
                  <Avatar className="w-32 h-32 border-4 border-primary/20">
                    <AvatarImage src={avatarImage} alt={user.name} />
                    <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <Button 
                    size="icon" 
                    className="absolute bottom-0 right-0 rounded-full w-10 h-10 bg-primary hover:bg-primary-dark"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
                <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                <p className="text-muted-foreground mb-4">{user.email}</p>
                <Badge className="mb-6 bg-gradient-hero">Premium Member</Badge>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border/30">
                    <span className="text-muted-foreground">Phone:</span>
                    <span className="font-medium">{user.phone}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/30">
                    <span className="text-muted-foreground">Member Since:</span>
                    <span className="font-medium">{user.memberSince}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Favorite Sport:</span>
                    <span className="font-medium">{user.favoriteSport}</span>
                  </div>
                </div>
                
                <Button className="w-full mt-6 bg-gradient-hero hover:opacity-90">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats and Activity */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-2xl font-bold mb-4">Your Stats</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <Card key={index} className="glass-card-strong border-border/50 overflow-hidden">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card-strong border-border/50">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div>
                          <h4 className="font-semibold mb-1">{activity.sport}</h4>
                          <p className="text-sm text-muted-foreground">
                            {activity.date} at {activity.time}
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-accent/20 text-accent border-accent/50">
                          {activity.status}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Activity
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
