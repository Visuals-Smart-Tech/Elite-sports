import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Award, Heart, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our training programs and facilities",
    },
    {
      icon: Award,
      title: "Achievement",
      description: "Helping athletes reach their full potential and achieve their sporting goals",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Driven by our love for sports and commitment to athletic development",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Using cutting-edge training methods and state-of-the-art equipment",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About Elite Sports Centre
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A premier destination for athletes of all levels, offering world-class facilities and expert coaching 
            across multiple sports disciplines.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="bg-gradient-card border-none">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Elite Sports Centre, we are dedicated to creating an environment where athletes can thrive. 
                Our mission is to provide top-tier facilities, expert coaching, and a supportive community that 
                empowers individuals to reach their athletic potential. Whether you're a beginner or a professional, 
                we're here to support your journey every step of the way.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-hero flex items-center justify-center">
                      <value.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Facilities Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6">World-Class Facilities</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Our state-of-the-art facility features premium courts for volleyball, football, badminton, and cricket. 
                  Each court is meticulously maintained to international standards, ensuring optimal playing conditions.
                </p>
                <p>
                  We offer modern amenities including changing rooms, showers, equipment rental, and a pro shop. 
                  Our facility is designed with athletes in mind, providing everything you need for an exceptional training experience.
                </p>
                <p>
                  With flexible booking hours and expert staff on-site, we make it easy for you to focus on what matters most - 
                  improving your game and achieving your goals.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
