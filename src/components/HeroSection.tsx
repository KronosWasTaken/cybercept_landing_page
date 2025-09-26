import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/animations";
import cyberOffice from "/lovable-uploads/02f9ec66-e12b-4b88-8ca0-bbf300cc7ad4.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${cyberOffice})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-darker/90 via-cyber-dark/95 to-cyber-dark/90" />
      
      {/* Cyber Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-[linear-gradient(rgba(0,255,136,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,136,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative container mx-auto px-6 text-center max-w-4xl">
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <span className="text-foreground">Your organization is</span>
          <br />
          <span className="text-cyber-green drop-shadow-lg">always secure with</span>
          <br />
          <span className="text-cyber-green drop-shadow-lg">us.</span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-cyber-text mb-12 max-w-3xl mx-auto leading-relaxed"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.2 }}
        >
          We specialize in developing protection strategies against attacks, 
          minimizing risks for your business through proactive cybersecurity 
          measures. We tailor our approach to your industry segment and the 
          unique needs of each project we support.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.4 }}
        >
          <Button 
            variant="cyber" 
            size="lg" 
            className="text-lg px-8 py-4 h-auto shadow-cyber hover:shadow-cyber/70 transition-all duration-300 transform hover:scale-105"
          >
            Talk to the Cybercept Team
          </Button>
        </motion.div>
      </div>

      {/* Floating Security Elements */}
      <div className="absolute bottom-20 left-10 w-16 h-16 border-2 border-cyber-green/30 rounded-full animate-pulse" />
      <div className="absolute top-32 right-20 w-12 h-12 bg-cyber-green/10 rounded-lg rotate-45 animate-bounce" />
      <div className="absolute bottom-40 right-16 w-8 h-8 border border-cyber-green/40 rotate-12" />
    </section>
  );
};

export default HeroSection;