import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Star } from "lucide-react";
import broilerImage from "@/assets/broiler-chicken.jpg";
import countryImage from "@/assets/country-chicken.jpg";

const ChickenTypes = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+1234567890";
  };

  const chickenTypes = [
    {
      name: "Premium Broiler Chicken",
      image: broilerImage,
      price: "₹180",
      originalPrice: "₹220",
      features: ["Tender & juicy", "Farm fresh", "Cleaned & dressed", "Same day delivery"],
      rating: 4.8,
      popular: true
    },
    {
      name: "Country Chicken",
      image: countryImage,
      price: "₹380",
      originalPrice: "₹420",
      features: ["Free-range", "Natural taste", "High protein", "Organic feed"],
      rating: 4.9,
      popular: false
    },
    {
      name: "Live Chicken",
      image: broilerImage,
      price: "₹160",
      originalPrice: "₹190",
      features: ["Fresh & live", "Customer choice", "Instant processing", "Maximum freshness"],
      rating: 4.7,
      popular: false
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-earth-brown mb-4">
            Fresh Chicken Varieties
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from our premium selection of farm-fresh chicken varieties. 
            All chickens are sourced from trusted local farms.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {chickenTypes.map((chicken, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                chicken.popular ? 'ring-2 ring-warm-orange' : ''
              }`}
            >
              {chicken.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-warm-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={chicken.image} 
                  alt={chicken.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold text-earth-brown flex items-center justify-between">
                  {chicken.name}
                  <div className="flex items-center text-warm-yellow">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm text-earth-brown ml-1">{chicken.rating}</span>
                  </div>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl font-bold text-warm-orange">{chicken.price}</span>
                    <span className="text-sm text-muted-foreground">/kg</span>
                  </div>
                  <span className="text-sm text-muted-foreground line-through">{chicken.originalPrice}/kg</span>
                </div>
                
                <ul className="space-y-2">
                  {chicken.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <span className="text-fresh-green mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={handleCallNow}
                  variant="cta" 
                  className="w-full mt-4"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call to Order
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            All prices are per kilogram. Free delivery on orders above ₹500
          </p>
          <Button 
            onClick={handleCallNow}
            variant="call" 
            size="lg"
            className="text-lg px-8 py-4"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call +1 (234) 567-8900 to Order Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ChickenTypes;