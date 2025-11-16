import { Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  const handleCallNow = () => {
    window.location.href = "tel:08122515277";
  };

  return (
    <footer className="bg-earth-brown text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Business Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-warm-yellow">Golden Chicken Shop</h3>
            <p className="text-white/80 mb-4 leading-relaxed">
              Your trusted source for premium fresh chicken for over 15 years. 
              Quality, freshness, and customer satisfaction are our top priorities.
            </p>
            <div className="flex items-center mb-2">
              <span className="text-warm-yellow mr-2">⭐</span>
              <span>4.8/5 Rating from 1000+ customers</span>
            </div>
          </div>
          
          {/* Quick Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-warm-yellow">Quick Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-warm-orange mr-3" />
                <div>
                  <button 
                    onClick={handleCallNow}
                    className="text-white hover:text-warm-yellow transition-colors font-semibold"
                  >
                    08122 515277
                  </button>
                  <p className="text-sm text-white/60">Call for instant ordering</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-warm-orange mr-3" />
                <div>
                  <p className="text-white">
                    37, 15th Cross St, Venkateshwara Nagar,
                  </p>
                  <p className="text-white">
                    Meenakshi Nagar, Ramapuram,
                  </p>
                  <p className="text-sm text-white/60">
                    Chennai, Tamil Nadu 600089
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-warm-orange mr-3" />
                <div>
                  <p className="text-white">6:00 AM – 10:00 PM (Mon–Sun)</p>
                  <p className="text-sm text-white/60">* Hours may differ on public holidays</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-warm-yellow">Our Services</h4>
            <ul className="space-y-2">
              <li className="flex items-center">
                <span className="text-warm-orange mr-2">✓</span>
                <span>Fresh Broiler Chicken</span>
              </li>
              <li className="flex items-center">
                <span className="text-warm-orange mr-2">✓</span>
                <span>Premium Country Chicken</span>
              </li>
              <li className="flex items-center">
                <span className="text-warm-orange mr-2">✓</span>
                <span>Live Chicken Selection</span>
              </li>
              <li className="flex items-center">
                <span className="text-warm-orange mr-2">✓</span>
                <span>Same Day Delivery</span>
              </li>
              <li className="flex items-center">
                <span className="text-warm-orange mr-2">✓</span>
                <span>Custom Cleaning & Dressing</span>
              </li>
              <li className="flex items-center">
                <span className="text-warm-orange mr-2">✓</span>
                <span>Bulk Orders for Events</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/60">
            © 2024 Golden Chicken Shop. All rights reserved. | 
            <span className="text-warm-yellow"> Serving golden quality chicken with love since 2009</span>
          </p>
          <p className="text-sm text-white/40 mt-2">
            SEO Keywords: Golden chicken shop, fresh chicken shop, broiler chicken, country chicken, buy chicken near me, local chicken delivery
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;