import { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { fadeInUp, staggerContainer, staggerItem } from "@/animations";

const ServiceTowersSection = () => {
  const [expandedTower, setExpandedTower] = useState<number | null>(1);

  const serviceTowers = [
    {
      number: 1,
      title: "NOC (Availability)",
      items: ["24x7 Availability Monitoring", "Performance", "Capacity", "Root Cause Management"],
      isExpanded: true
    },
    {
      number: 2,
      title: "Secops (Support)",
      items: ["Security Incident Response", "Threat Hunting", "Vulnerability Assessment", "Security Monitoring"],
      isExpanded: false
    },
    {
      number: 3,
      title: "Prevention",
      items: ["Proactive Security Measures", "Risk Assessment", "Security Training", "Policy Development"],
      isExpanded: false
    },
    {
      number: 4,
      title: "GV/CETEM",
      items: ["Governance Framework", "Compliance Management", "Risk Management", "Audit Support"],
      isExpanded: false
    },
    {
      number: 5,
      title: "Cloud Security",
      items: ["Cloud Security Assessment", "Multi-Cloud Management", "Identity Management", "Data Protection"],
      isExpanded: false
    },
    {
      number: 6,
      title: "Infrastructure Security",
      items: ["Network Security", "Endpoint Protection", "Access Control", "Security Architecture"],
      isExpanded: false
    },
    {
      number: 7,
      title: "CSIRT (Security Monitoring)",
      items: ["Monitoring security alerts", "Screening", "Investigations and Recommendations", "Threat Hunting", "Containment and Eradication"],
      isExpanded: false
    },
    {
      number: 8,
      title: "CTI (Threat Intel)",
      items: ["Opponent research", "Deep/Dark Web monitoring", "IOC's (Indicators of Compromise) and TTP's (Tactics, Techniques, and Procedures)", "Cyber Intelligence"],
      isExpanded: false
    },
    {
      number: 9,
      title: "Application Security",
      items: ["Reduce risk in the development cycle", "Security in the DevOps methodology", "Use SAST (Static Application Security Testing)/DAST (Dynamic Application Security Testing)/IAST (Interactive Application Security Testing) Methodologies", "Monitor and protect API (Application Programming Interface) and Micro Services"],
      isExpanded: false
    },
    {
      number: 10,
      title: "RED TEAM",
      items: ["Pentest in Infrastructure", "Pentest on mobile devices", "Pentest in web applications", "Breach Simulation and Attacks"],
      isExpanded: false
    }
  ];

  const toggleTower = (towerNumber: number) => {
    setExpandedTower(expandedTower === towerNumber ? null : towerNumber);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-cyber-green/5 to-cyber-green/10">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-foreground">Through tailored service towers, we provide the </span>
            <span className="text-cyber-green">specialized care and expertise</span>
            <span className="text-foreground"> required for every aspect of </span>
            <span className="text-cyber-green">information security</span>
          </h2>
        </motion.div>

        {/* Service Towers Grid */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Left Side - Odd Numbers (1,3,5,7,9) */}
          <motion.div 
            className="space-y-4 mt-16"
            variants={staggerContainer}
          >
            {serviceTowers.filter(tower => tower.number % 2 === 1).map((tower) => (
              <motion.div 
                key={tower.number}
                className="border border-cyber-green/20 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-cyber-green/40"
                variants={staggerItem}
                whileHover={{ y: -2 }}
              >
                <button
                  onClick={() => toggleTower(tower.number)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-cyber-green/5 transition-colors duration-300"
                >
                  <div className="flex items-center space-x-4">
                    {/* Tower Number Icon */}
                    <div className="w-12 h-12 bg-cyber-green rounded-lg flex items-center justify-center">
                      <span className="text-cyber-dark font-bold text-lg">{tower.number}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground">
                      {tower.title}
                    </h3>
                  </div>

                  <div className="text-cyber-green">
                    {expandedTower === tower.number ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                {expandedTower === tower.number && (
                  <div className="px-6 pb-6 border-t border-cyber-green/10">
                    <div className="pt-4 space-y-2">
                      {tower.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-cyber-green rounded-full" />
                          <span className="text-cyber-text">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Even Numbers (2,4,6,8,10) */}
          <motion.div 
            className="space-y-4 mt-0"
            variants={staggerContainer}
          >
            {serviceTowers.filter(tower => tower.number % 2 === 0).map((tower) => (
              <motion.div 
                key={tower.number}
                className="border border-cyber-green/20 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-cyber-green/40"
                variants={staggerItem}
                whileHover={{ y: -2 }}
              >
                <button
                  onClick={() => toggleTower(tower.number)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-cyber-green/5 transition-colors duration-300"
                >
                  <div className="flex items-center space-x-4">
                    {/* Tower Number Icon */}
                    <div className="w-12 h-12 bg-cyber-green rounded-lg flex items-center justify-center">
                      <span className="text-cyber-dark font-bold text-lg">{tower.number}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground">
                      {tower.title}
                    </h3>
                  </div>

                  <div className="text-cyber-green">
                    {expandedTower === tower.number ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                {expandedTower === tower.number && (
                  <div className="px-6 pb-6 border-t border-cyber-green/10">
                    <div className="pt-4 space-y-2">
                      {tower.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-cyber-green rounded-full" />
                          <span className="text-cyber-text">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom Description */}
        <div className="mt-16 text-center">
          <p className="text-lg text-cyber-text max-w-4xl mx-auto">
            Each tower corresponds to a specific area of expertise and responsibility within the SOC, 
            enabling a focused and efficient approach to identifying, responding to, and neutralizing 
            <span className="text-cyber-green font-semibold"> threats.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServiceTowersSection;