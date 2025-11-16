import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-chickens.jpg";

const Hero = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+918122515277";
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Logo in top left */}
      <div className="absolute top-6 left-6 z-20">
        <img 
          src="/lovable-uploads/b0fb6b2d-7a17-4537-af07-9b64eeff8445.png" 
          alt="Golden Chicken Shop Logo" 
          className="w-20 h-20 md:w-24 md:h-24 object-contain hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-earth-brown/80 via-earth-brown/60 to-transparent"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Golden Chicken
            <span className="block text-warm-yellow">Shop</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-cream max-w-2xl mx-auto">
            Farm-fresh broiler and country chicken delivered daily. 
            Quality you can trust, prices you'll love.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              variant="call" 
              size="lg"
              onClick={handleCallNow}
              className="text-lg px-8 py-4"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now to Order
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="text-lg px-8 py-4 border-white text-earth-brown hover:bg-white"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Find Our Location
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-cream">
            <div className="flex items-center">
              <span className="text-warm-yellow font-semibold mr-2">📞</span>
              <span>08122 515277</span>
            </div>
            <div className="flex items-center">
              <span className="text-warm-yellow font-semibold mr-2">🕒</span>
              <span>Open: 6:00 AM – 10:00 PM (Mon–Sun)</span>
            </div>
            <div className="flex items-center">
              <span className="text-warm-yellow font-semibold mr-2">🚚</span>
              <span>With In 10 minutes Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;