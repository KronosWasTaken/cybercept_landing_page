import { Shield, Link, Star, Users, Clock, Award } from "lucide-react";
import { motion } from "motion/react";
import { fadeInUp, staggerContainer, staggerCard } from "@/animations";

const ServicesSection = () => {
  const services = [
    {
      icon: Shield,
      title: "Our comprehensive services include security monitoring, incident detection and response, vulnerability management, and regulatory compliance.",
      description: ""
    },
    {
      icon: Link,
      title: "We don't just sell technology; we operate it and support our customers to maximize performance.",
      description: ""
    },
    {
      icon: Star,
      title: "Excellence is guaranteed in every aspect of our service.",
      description: ""
    },
    {
      icon: Users,
      title: "Our consultancy services assist companies in developing and implementing effective cybersecurity policies.",
      description: ""
    },
    {
      icon: Clock,
      title: "We are a Professional Service Latin America, an Advanced Partner and sales leaders for the top manufacturers we represent.",
      description: ""
    },
    {
      icon: Award,
      title: "Certified technical staff. ISO 27001 certification underscores our commitment to best cybersecurity practices.",
      description: ""
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-cyber-darker to-background">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-cyber-green/30 text-cyber-green text-sm font-medium mb-6">
            CYBERSECURITY
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            Cybercept Professional Services
          </h2>
          
          <p className="text-lg text-cyber-text max-w-3xl mx-auto">
            We offer managed security services so you can focus on your core business, 
            confident in your protected environment.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="group p-8 rounded-xl bg-gradient-dark border border-cyber-green/20 hover:border-cyber-green/40 transition-all duration-300 hover:shadow-cyber/20"
              variants={staggerCard}
              whileHover={{ y: -5 }}
            >
              <div className="mb-6">
                <div className="w-12 h-12 rounded-lg bg-cyber-green/20 flex items-center justify-center group-hover:bg-cyber-green/30 transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-cyber-green" />
                </div>
              </div>
              
              <p className="text-cyber-text leading-relaxed group-hover:text-foreground transition-colors duration-300">
                {service.title}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;