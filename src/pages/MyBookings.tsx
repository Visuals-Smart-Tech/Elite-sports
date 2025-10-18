import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Clock, Edit2, Trash2, CheckCircle } from "lucide-react";
import { useInView } from "react-intersection-observer";
import volleyballImage from "@/assets/volleyball.jpg";
import footballImage from "@/assets/football.jpg";
import badmintonImage from "@/assets/badminton.jpg";
import cricketImage from "@/assets/cricket.jpg";

interface Booking {
  sport: string;
  date: string;
  time: string;
  timestamp: string;
}

const MyBookings = () => {
  const { toast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem("bookings");
    return stored ? JSON.parse(stored) : [];
  });

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const sportImages: Record<string, string> = {
    Volleyball: volleyballImage,
    Football: footballImage,
    Badminton: badmintonImage,
    Cricket: cricketImage,
  };

  const handleEdit = (index: number) => {
    toast({
      title: "Edit Booking",
      description: "This feature would open an edit dialog in a full implementation.",
    });
  };

  const handleCancel = (index: number) => {
    const updatedBookings = bookings.filter((_, i) => i !== index);
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    
    toast({
      title: "Booking Cancelled",
      description: "Your court booking has been cancelled successfully.",
      variant: "destructive",
    });
  };

  const getStatus = (dateStr: string) => {
    const bookingDate = new Date(dateStr);
    const today = new Date();
    return bookingDate > today ? "Upcoming" : "Confirmed";
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            My Bookings
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your court reservations and upcoming sessions
          </p>
        </motion.div>

        {/* Bookings Grid */}
        {bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="glass-card-strong max-w-md mx-auto p-12 rounded-2xl">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-2xl font-bold mb-2">No Bookings Yet</h3>
              <p className="text-muted-foreground mb-6">
                Start by booking your first court session
              </p>
              <Button 
                onClick={() => window.location.href = "/booking"}
                className="bg-gradient-hero hover:opacity-90"
              >
                Book a Court
              </Button>
            </div>
          </motion.div>
        ) : (
          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map((booking, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card-strong overflow-hidden group hover:shadow-glow transition-all duration-300 border-border/50">
                  {/* Sport Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={sportImages[booking.sport]}
                      alt={booking.sport}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                    <Badge 
                      className={`absolute top-4 right-4 ${
                        getStatus(booking.timestamp) === "Upcoming" 
                          ? "bg-accent/90 text-accent-foreground" 
                          : "bg-primary/90 text-primary-foreground"
                      }`}
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {getStatus(booking.timestamp)}
                    </Badge>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{booking.sport}</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{booking.time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-border/50">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleEdit(index)}
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-destructive hover:text-destructive"
                        onClick={() => handleCancel(index)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
