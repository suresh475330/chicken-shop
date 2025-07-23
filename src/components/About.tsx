import { Card, CardContent } from "@/components/ui/card";
import { Shield, Clock, Heart, Award } from "lucide-react";
// Using the real shop interior image

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Quality Assured",
      description: "Every chicken is carefully selected and quality-checked before reaching you"
    },
    {
      icon: Clock,
      title: "Always Fresh",
      description: "Daily delivery from local farms ensures maximum freshness and taste"
    },
    {
      icon: Heart,
      title: "Family Trusted",
      description: "Serving the community for over 15 years with love and dedication"
    },
    {
      icon: Award,
      title: "Best Prices",
      description: "Competitive pricing without compromising on quality or service"
    }
  ];

  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src="/lovable-uploads/3fff7b7d-748f-4cb7-bbc9-d43fe70e2ddd.png" 
                alt="Inside Golden Chicken Shop - customers shopping for fresh chicken"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-earth-brown/30 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-warm-orange">15+</div>
                <div className="text-sm text-muted-foreground">Years Serving</div>
              </div>
            </div>
            
            <div className="absolute -top-6 -left-6 bg-warm-orange rounded-xl p-4 shadow-xl">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1000+</div>
                <div className="text-xs text-white/90">Happy Customers</div>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-earth-brown mb-6">
                About Golden
                <span className="text-warm-orange"> Chicken Shop</span>
              </h2>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over 15 years, Golden Chicken Shop has been your trusted neighborhood 
                chicken supplier, committed to providing the freshest, highest-quality chicken 
                to families in our community. Our chickens are sourced directly from local farms, 
                ensuring you get the best taste and nutrition for your family.
              </p>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe that good food brings families together. That's why we 
                maintain the highest standards of hygiene, freshness, and customer 
                service. When you choose us, you're choosing quality, trust, and 
                a legacy of excellence.
              </p>
            </div>
            
            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="bg-warm-orange/10 p-2 rounded-lg flex-shrink-0">
                        <value.icon className="h-5 w-5 text-warm-orange" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-earth-brown mb-1">{value.title}</h3>
                        <p className="text-sm text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;