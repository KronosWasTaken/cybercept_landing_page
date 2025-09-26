import { Button } from "@/components/ui/button";
import cyberOffice from "/lovable-uploads/02f9ec66-e12b-4b88-8ca0-bbf300cc7ad4.png";
import { Shield, Clock, Users } from "lucide-react";

const SOCSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Implementation of a basic, advanced, or modularized SOC, customized to your specific requirements."
    },
    {
      icon: Clock,
      title: "With operations centers in Rio de Janeiro and São Paulo, we provide round-the-clock, year-round coverage."
    },
    {
      icon: Users,
      title: "Specialized support ensures continuous monitoring of your environments."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-cyber-gray/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-cyber-green/30 text-cyber-green text-sm font-medium mb-6">
            CYBERSECURITY
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            <span className="text-foreground">Beyond just top-tier solutions, an </span>
            <span className="text-cyber-green">operations center dedicated to your protection.</span>
          </h2>
          
          <p className="text-lg text-cyber-text max-w-3xl mx-auto mb-12">
            We deliver market-leading solutions paired with an expert team 
            that monitors, analyzes, detects, and responds to security 
            threats across endpoints and networks.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left - SOC Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img 
                src={cyberOffice}
                alt="Security Operations Center"
                className="w-full h-96 object-cover"
              />
              
              {/* SOC Label Overlay */}
              <div className="absolute bottom-6 left-6">
                <div className="bg-cyber-green text-cyber-dark px-6 py-3 rounded-lg font-bold text-lg">
                  SOC SP
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-cyber-green/20 backdrop-blur-sm rounded-xl p-4 border border-cyber-green/30">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyber-green">24/7</div>
                <div className="text-xs text-cyber-text">Monitoring</div>
              </div>
            </div>
          </div>

          {/* Right - Features */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-cyber-green/20 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-cyber-green" />
                </div>
                
                <p className="text-cyber-text leading-relaxed pt-2">
                  {feature.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SOCSection;