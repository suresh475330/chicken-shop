import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-chickens.jpg";

const Hero = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+1234567890";
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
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
            Fresh & Premium
            <span className="block text-warm-yellow">Chicken Shop</span>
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
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-earth-brown"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Find Our Location
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-cream">
            <div className="flex items-center">
              <span className="text-warm-yellow font-semibold mr-2">📞</span>
              <span>+1 (234) 567-8900</span>
            </div>
            <div className="flex items-center">
              <span className="text-warm-yellow font-semibold mr-2">🕒</span>
              <span>Open: 7 AM - 8 PM Daily</span>
            </div>
            <div className="flex items-center">
              <span className="text-warm-yellow font-semibold mr-2">🚚</span>
              <span>Same Day Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;