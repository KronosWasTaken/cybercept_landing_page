import { Eye, Lock, Cloud } from "lucide-react";

const OtherServicesSection = () => {
  const otherServices = [
    {
      icon: Eye,
      title: "Observability",
      description: "We provide monitoring, data collection, and metrics solutions to identify and understand issues in your environment, and even predictively resolve them."
    },
    {
      icon: Lock,
      title: "Privacy and Data Protection",
      description: "Consulting services for compliance with the Brazilian General Data Protection Law and other relevant privacy, governance, and GRC (Governance, Risk, and Compliance) regulations."
    },
    {
      icon: Cloud,
      title: "Cloud and Infrastructure",
      description: "Infrastructure designed for hosting services and applications in the cloud, eliminating the need for physical storage on servers and devices."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-cyber-green/10 to-cyber-green/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-cyber-green/30 text-cyber-green text-sm font-medium mb-6">
            OTHER SERVICES
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {otherServices.map((service, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-cyber-green border-2 border-cyber-green hover:bg-cyber-green/90 transition-all duration-300 hover:shadow-cyber/30 hover:scale-105"
            >
              <div className="mb-6">
                <div className="w-16 h-16 rounded-xl bg-cyber-dark flex items-center justify-center group-hover:bg-cyber-darker transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-cyber-green" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-cyber-dark">
                {service.title}
              </h3>
              
              <p className="text-cyber-dark/80 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherServicesSection;