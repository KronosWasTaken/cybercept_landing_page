import { motion } from "motion/react";
import { fadeInLeft, fadeInRight, scrollReveal } from "@/animations";
import professionalExpert from "/lovable-uploads/2ebfd8a8-00fd-48d8-88c9-e9afc6e04d31.png";

const AboutSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background to-cyber-gray/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            variants={fadeInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="text-center lg:text-left">
              <div className="inline-block px-4 py-2 rounded-full border border-cyber-green/30 text-cyber-green text-sm font-medium mb-6">
                CYBERSECURITY
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                <span className="text-foreground">You don't need every technology, just the </span>
                <span className="text-cyber-green">best strategies and experts.</span>
              </h2>

              <p className="text-lg text-cyber-text leading-relaxed">
                We deliver top-notch cybersecurity services and solutions, tailored to your 
                organization's needs, ensuring comprehensive protection for your operations.
              </p>
            </div>
          </motion.div>

          {/* Right Content - Professional in Shield */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            variants={fadeInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="relative">
              {/* Shield Shape Background */}
              <div className="w-80 h-96 relative">
                {/* Shield SVG Shape */}
                <svg 
                  viewBox="0 0 240 300" 
                  className="w-full h-full absolute inset-0"
                  fill="none"
                >
                  <path
                    d="M120 20 C160 20, 200 40, 200 80 L200 180 C200 220, 180 260, 120 280 C60 260, 40 220, 40 180 L40 80 C40 40, 80 20, 120 20 Z"
                    fill="url(#shieldGradient)"
                    stroke="hsl(var(--cyber-green))"
                    strokeWidth="3"
                  />
                  <defs>
                    <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--cyber-green) / 0.2)" />
                      <stop offset="100%" stopColor="hsl(var(--cyber-green) / 0.1)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Professional Image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-80 rounded-lg overflow-hidden">
                    <img 
                      src={professionalExpert}
                      alt="Cybersecurity Professional"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Security Icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-cyber-green/20 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6 text-cyber-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>

              <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-cyber-green/10 rounded-lg rotate-45 animate-bounce" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;