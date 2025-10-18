import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import volleyballImage from "@/assets/volleyball.jpg";
import footballImage from "@/assets/football.jpg";
import badmintonImage from "@/assets/badminton.jpg";
import cricketImage from "@/assets/cricket.jpg";

const Booking = () => {
  const { toast } = useToast();
  const [selectedSport, setSelectedSport] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");

  const sports = [
    { id: "volleyball", name: "Volleyball", image: volleyballImage, price: "$25/hour" },
    { id: "football", name: "Football", image: footballImage, price: "$40/hour" },
    { id: "badminton", name: "Badminton", image: badmintonImage, price: "$20/hour" },
    { id: "cricket", name: "Cricket", image: cricketImage, price: "$35/hour" },
  ];

  const timeSlots = [
    "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM",
  ];

  // Simulate unavailable slots
  const unavailableSlots = ["09:00 AM", "02:00 PM", "06:00 PM", "08:00 PM"];
  
  const isSlotAvailable = (time: string) => !unavailableSlots.includes(time);

  const handleBooking = () => {
    if (!selectedSport || !selectedDate || !selectedTime) {
      toast({
        title: "Incomplete Booking",
        description: "Please select a sport, date, and time slot.",
        variant: "destructive",
      });
      return;
    }

    // Store booking in localStorage
    const booking = {
      sport: sports.find(s => s.id === selectedSport)?.name,
      date: format(selectedDate, "PPP"),
      time: selectedTime,
      timestamp: new Date().toISOString(),
    };

    const existingBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    existingBookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existingBookings));

    toast({
      title: "Booking Confirmed! 🎉",
      description: `Your ${booking.sport} court is booked for ${booking.date} at ${booking.time}`,
    });

    // Reset form
    setSelectedSport("");
    setSelectedDate(undefined);
    setSelectedTime("");
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Book Your Court
          </h1>
          <p className="text-xl text-muted-foreground">
            Select your sport, choose a date and time, and secure your spot
          </p>
        </motion.div>

        {/* Sport Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">1. Choose Your Sport</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sports.map((sport) => (
              <Card
                key={sport.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedSport === sport.id ? "ring-2 ring-primary shadow-glow" : ""
                }`}
                onClick={() => setSelectedSport(sport.id)}
              >
                <div className="relative h-40 overflow-hidden rounded-t-lg">
                  <img
                    src={sport.image}
                    alt={sport.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-1">{sport.name}</h3>
                  <p className="text-sm text-muted-foreground">{sport.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Date and Time Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Date Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  2. Select Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal h-12",
                        !selectedDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </CardContent>
            </Card>
          </motion.div>

          {/* Time Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  3. Select Time Slot
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                  {timeSlots.map((time) => {
                    const available = isSlotAvailable(time);
                    return (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        className={cn(
                          "h-12",
                          selectedTime === time && "bg-gradient-hero",
                          !available && "opacity-50 cursor-not-allowed"
                        )}
                        onClick={() => available && setSelectedTime(time)}
                        disabled={!available}
                      >
                        {time}
                        {!available && <span className="ml-1 text-xs">•</span>}
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Booking Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Sport:</span>
                <span className="font-medium">
                  {selectedSport ? sports.find(s => s.id === selectedSport)?.name : "Not selected"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-medium">
                  {selectedDate ? format(selectedDate, "PPP") : "Not selected"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Time:</span>
                <span className="font-medium">{selectedTime || "Not selected"}</span>
              </div>
              <div className="flex justify-between py-2 text-lg font-bold">
                <span>Total:</span>
                <span>
                  {selectedSport ? sports.find(s => s.id === selectedSport)?.price : "$0"}
                </span>
              </div>
              <Button
                onClick={handleBooking}
                className="w-full bg-gradient-hero hover:opacity-90 h-12 text-lg"
                size="lg"
              >
                Confirm Booking
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Booking;
