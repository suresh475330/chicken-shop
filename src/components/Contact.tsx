import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+1234567890";
  };

  const handleDirections = () => {
    window.open("https://share.google/x97d09yldTrb1kmC6", "_blank");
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
                <p className="text-2xl font-bold text-warm-orange mb-2">08122 515277</p>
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
                  37, 15th Cross St, Venkateshwara Nagar,<br />
                  Meenakshi Nagar, Ramapuram,<br />
                  Chennai, Tamil Nadu 600089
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
                    <span>Monday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tuesday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wednesday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thursday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-semibold">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="mt-4 p-3 bg-warm-yellow/20 rounded-lg">
                    <p className="text-sm text-earth-brown">
                      <strong>Note:</strong> Hours may differ on public holidays.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <div className="relative">
            <div className="bg-muted rounded-2xl h-96 flex items-center justify-center border-2 border-dashed border-border p-0 overflow-hidden">
              <iframe
                title="Golden Chicken Shop Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.1095340294432!2d80.17390619999999!3d13.0286962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5261d9d210c525%3A0x6fc474b165bb5ede!2sGolden%20chicken%20shop!5e0!3m2!1sen!2sin!4v1754993940107!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "24rem", borderRadius: "1rem" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-96 rounded-2xl"
              ></iframe>
            </div>

            {/* Delivery Info Overlay */}
            <Card className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-earth-brown">Free Delivery</h4>
                    <p className="text-sm text-muted-foreground">Orders above 2KG</p>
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
              Call 08122 515277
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