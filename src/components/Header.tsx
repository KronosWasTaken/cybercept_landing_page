import { Button } from "@/components/ui/button";

const Header = () => {
  const navigationItems = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Solutions", href: "#solutions" },
    { name: "Clients", href: "#clients" },
    { name: "Governance", href: "#governance" },
    { name: "Media", href: "#media" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/cybercept.svg" 
              alt="Cybercept Logo" 
              className="w-10 h-10 object-contain bg-transparent"
              style={{ backgroundColor: 'transparent' }}
            />
            <span className="text-xl font-bold text-foreground">cybercept</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-cyber-text hover:text-cyber-green transition-colors duration-300 font-medium"
              >
                {item.name}
              </a>
            ))}
            
          </nav>

          {/* Contact Button */}
          <Button variant="cyber" size="lg" className="hidden md:inline-flex">
            Contact
          </Button>

          {/* Mobile Menu Button */}
          <Button variant="cyber-ghost" size="icon" className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;