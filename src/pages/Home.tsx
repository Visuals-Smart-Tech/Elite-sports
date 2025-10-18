import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Users, Trophy, Clock } from "lucide-react";
import { useInView } from "react-intersection-observer";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import volleyballImage from "@/assets/volleyball.jpg";
import footballImage from "@/assets/football.jpg";
import badmintonImage from "@/assets/badminton.jpg";
import cricketImage from "@/assets/cricket.jpg";
import sports_bg from "@/assets/sports-bg.mp4";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- React Router
import { ArrowRightIcon } from "@heroicons/react/24/outline";


const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate(); // <-- useNavigate for redirection
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const sports = [
    { name: "Volleyball", image: volleyballImage, color: "from-orange-500 to-red-500",bookingUrl: "/booking", },
    { name: "Football", image: footballImage, color: "from-green-500 to-emerald-500" ,bookingUrl: "/booking",},
    { name: "Badminton", image: badmintonImage, color: "from-blue-500 to-cyan-500",bookingUrl: "/booking", },
    { name: "Cricket", image: cricketImage, color: "from-yellow-500 to-amber-500",bookingUrl: "/booking", },
  ];

  const features = [
    {
      icon: Calendar,
      title: "Easy Booking",
      description: "Book your court in seconds with our simple booking system",

    },
    {
      icon: Users,
      title: "Expert Coaches",
      description: "Learn from certified professionals with years of experience",
    },
    {
      icon: Trophy,
      title: "Premium Facilities",
      description: "World-class courts and equipment for optimal performance",
    },
    {
      icon: Clock,
      title: "Flexible Hours",
      description: "Open 7 days a week with extended hours for your convenience",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
<section className="relative h-screen flex items-center justify-center overflow-hidden">
  {/* Background Video with subtle zoom animation */}
  <motion.video
    autoPlay
    loop
    muted
    playsInline
    initial={{ scale: 1 }}
    animate={{ scale: 1.08 }}
    transition={{ duration: 20, ease: "easeOut", repeat: Infinity, repeatType: "mirror" }}
    className="absolute inset-0 z-0 w-full h-full object-cover"
  >
    <source src={sports_bg} type="video/mp4" />
  </motion.video>

  {/* Dark overlay to enhance text contrast */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80 z-0" />

  {/* Hero Content */}
  <div className="container mx-auto px-6 z-10">
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.25 },
        },
      }}
      className="max-w-3xl text-center md:text-left"
    >
      {/* Title */}
      <motion.h1
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
      >
        Train Like a Champion
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="text-lg md:text-2xl text-gray-300 mb-8 leading-relaxed"
      >
        Premium sports facilities with expert coaching for volleyball, football,
        badminton, and cricket. Your journey to excellence starts here.
      </motion.p>

      {/* Buttons */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
      >
        <Link to="/booking">
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-lg px-8 py-6 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
          >
            Book a Court
          </Button>
        </Link>

        <Link to="/about">
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-gray-300 text-white hover:bg-white/10 transition-all duration-300 rounded-xl hover:scale-105"
          >
            Learn More
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  </div>
</section>


      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#05060b] via-[#0a0b10] to-[#05060b]">
      {/* Background Motion Lights */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-500/20 blur-3xl rounded-full animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/3 text-center lg:text-left"
        >
          <h2 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,200,255,0.5)]">
            Our Sports
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mt-4 max-w-md">
            Find the perfect coach and book your favorite court instantly.
          </p>
        </motion.div>

        {/* Right Side */}
        <div className="lg:w-2/3 relative flex flex-col lg:flex-row items-center gap-6">
          {/* Main Image */}
          <motion.div
            key={activeIndex}
            layout
            className="w-full lg:w-[600px] h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer relative"
            onClick={() => navigate(sports[activeIndex].bookingUrl)} // <-- navigate
          >
            <img
              src={sports[activeIndex].image}
              alt={sports[activeIndex].name}
              className="w-full h-full object-cover"
            />
            {/* Bottom Name + Arrow */}
            <div
              className={`absolute bottom-0 left-0 w-full bg-gradient-to-t ${sports[activeIndex].color} from-opacity-80 to-opacity-0 p-4 flex items-center justify-between text-white font-semibold text-lg`}
            >
              <span>{sports[activeIndex].name}</span>
              <ArrowRightIcon className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Side Images */}
          <div className="flex flex-col gap-4">
            {sports.map((sport, index) => {
              if (index === activeIndex) return null;
              return (
                <motion.img
                  key={sport.name}
                  src={sport.image}
                  alt={sport.name}
                  className="w-40 h-28 object-cover rounded-lg cursor-pointer opacity-50 hover:opacity-100 hover:scale-105 transition-all duration-300 shadow-lg"
                  onClick={() => setActiveIndex(index)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-xl text-muted-foreground">
              Experience the difference at Elite Sports Centre
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card-strong text-center h-full hover:shadow-glow-accent transition-shadow border-border/50">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-hero flex items-center justify-center shadow-glow">
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Join thousands of athletes training at our facilities
            </p>
            <Link to="/booking">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Book Your Court Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
