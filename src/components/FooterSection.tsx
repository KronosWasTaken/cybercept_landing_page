import { ExternalLink, Linkedin, Instagram } from "lucide-react";

const FooterSection = () => {
  const locations = [
    "Arlington, VA",
    "Austin, TX", 
    "Budhanilkantha, Kathmandu",
    "Janakchowk, Janakpur"
  ];

  return (
    <footer className="py-16 bg-gradient-to-br from-cyber-darker to-cyber-dark border-t border-cyber-green/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-8">
              <img 
                src="/lovable-uploads/cybercept.svg" 
                alt="Cybercept Logo" 
                className="w-8 h-8 object-contain bg-transparent"
                style={{ backgroundColor: 'transparent' }}
              />
              <span className="text-2xl font-bold text-foreground">cybercept</span>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-cyber-green font-semibold mb-2">Company</h4>
                <div className="space-y-2 text-cyber-text">
                  <a href="#" className="hover:text-cyber-green transition-colors">Home</a>
                  <div>About Us</div>
                  <div>Services</div>
                </div>
              </div>

              <div className="flex space-x-4">
                <a 
                  href="https://www.linkedin.com/company/neelgai/about/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-cyber-green/30 flex items-center justify-center hover:border-cyber-green hover:bg-cyber-green/10 transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5 text-cyber-green" />
                </a>
                <a 
                  href="https://www.facebook.com/profile.php?id=61558400588347" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-cyber-green/30 flex items-center justify-center hover:border-cyber-green hover:bg-cyber-green/10 transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-cyber-green" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-1">
            <h4 className="text-cyber-green font-semibold mb-4">Location</h4>
            <div className="space-y-2">
              {locations.map((location, index) => (
                <div key={index} className="text-cyber-text">
                  {location}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-cyber-green font-semibold mb-4">Contact us</h4>
            <div className="space-y-3">
              <div className="text-cyber-text">
                <a href="mailto:support@cybercept.com" className="hover:text-cyber-green transition-colors">
                  support@cybercept.com
                </a>
              </div>
              <div className="text-cyber-text">
                <a href="tel:5735509350" className="hover:text-cyber-green transition-colors">
                  573.550.9350
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border Line */}
        <div className="mt-16 pt-8 border-t border-cyber-green/20">
          <div className="text-center text-cyber-text text-sm">
            <p>&copy; Copyright 2025. Neelgai All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;