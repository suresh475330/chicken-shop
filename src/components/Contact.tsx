import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+1234567890";
  };

  const handleDirections = () => {
    window.open("https://maps.google.com/", "_blank");
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-earth-brown mb-4">
            Visit Our Shop
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Come see our fresh selection or call us for quick ordering and delivery
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-earth-brown">
                  <Phone className="mr-3 h-6 w-6 text-warm-orange" />
                  Call Us Now
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-warm-orange mb-2">+1 (234) 567-8900</p>
                <p className="text-muted-foreground mb-4">
                  Quick ordering, instant quotes, and same-day delivery available
                </p>
                <Button onClick={handleCallNow} variant="call" className="w-full">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now to Order
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-earth-brown">
                  <MapPin className="mr-3 h-6 w-6 text-warm-orange" />
                  Our Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold mb-2">Golden Chicken Shop</p>
                <p className="text-muted-foreground mb-4">
                  123 Market Street, Downtown Area<br />
                  Your City, State 12345
                </p>
                <Button onClick={handleDirections} variant="outline" className="w-full">
                  <MapPin className="mr-2 h-4 w-4" />
                  Get Directions
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-earth-brown">
                  <Clock className="mr-3 h-6 w-6 text-warm-orange" />
                  Store Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Saturday</span>
                    <span className="font-semibold">7:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-semibold">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="mt-4 p-3 bg-warm-yellow/20 rounded-lg">
                    <p className="text-sm text-earth-brown">
                      <strong>Pro Tip:</strong> Call ahead for pre-orders and skip the wait!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Map Placeholder */}
          <div className="relative">
            <div className="bg-muted rounded-2xl h-96 flex items-center justify-center border-2 border-dashed border-border">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-warm-orange mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-earth-brown mb-2">Interactive Map</h3>
                <p className="text-muted-foreground mb-4">
                  Find us easily with our exact location
                </p>
                <Button onClick={handleDirections} variant="cta">
                  <MapPin className="mr-2 h-4 w-4" />
                  Open in Google Maps
                </Button>
              </div>
            </div>
            
            {/* Delivery Info Overlay */}
            <Card className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-earth-brown">Free Delivery</h4>
                    <p className="text-sm text-muted-foreground">Orders above ₹500</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl">🚚</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-16 bg-warm-orange/5 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-earth-brown mb-4">
            Ready to Order Fresh Chicken?
          </h3>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Don't wait! Call us now for the freshest chicken in town. 
            Same-day delivery available for orders placed before 6 PM.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleCallNow} variant="call" size="lg" className="text-lg px-8 py-4">
              <Phone className="mr-2 h-5 w-5" />
              Call +1 (234) 567-8900
            </Button>
            <Button onClick={handleDirections} variant="outline" size="lg" className="text-lg px-8 py-4">
              <MapPin className="mr-2 h-5 w-5" />
              Visit Our Shop
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;