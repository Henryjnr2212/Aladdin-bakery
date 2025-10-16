import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import { useState } from "react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent! 🎉",
        description: "We'll get back to you as soon as possible.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Spintex Road, Opposite Texpo Market",
      subdetails: "Accra, Ghana",
      color: "bg-gradient-primary",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+233 24 192 4649",
      subdetails: "Mon - Sat, 8am - 6pm",
      color: "bg-gradient-warm",
      link: "tel:+233241924649",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <FloatingElements type="bubbles" />

      {/* Header Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent-foreground font-medium text-sm mb-6 animate-fade-in-up">
            💬 Get in Touch
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
            Have questions or want to place an order? We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="hover-lift border-2 text-center group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => info.link && window.open(info.link, "_blank")}
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 ${info.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <info.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{info.title}</h3>
                  <p className="text-foreground font-semibold mb-1">
                    {info.details}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {info.subdetails}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <Card className="border-2 hover-lift">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">
                  Send Us a <span className="gradient-text">Message</span>
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="group">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-2 focus:border-primary transition-all duration-300 group-hover:border-primary/50"
                    />
                  </div>

                  <div className="group">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-2 focus:border-primary transition-all duration-300 group-hover:border-primary/50"
                    />
                  </div>

                  <div className="group">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                    >
                      Your Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us what you're looking for..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="border-2 focus:border-primary transition-all duration-300 group-hover:border-primary/50 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-primary text-primary-foreground hover:scale-105 transition-transform duration-300 shadow-lg"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2" size={20} />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Order Section */}
            <div className="space-y-6">
              <Card className="border-2 bg-gradient-primary text-primary-foreground p-8 hover-lift">
                <h3 className="text-2xl font-bold mb-4">
                  Quick Order via WhatsApp
                </h3>
                <p className="mb-6 text-primary-foreground/90">
                  Want to place an order right away? Chat with us on WhatsApp for
                  instant service and quick delivery!
                </p>
                <a
                  href="https://wa.me/233241924649"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full hover:scale-105 transition-transform duration-300 shadow-xl"
                  >
                    Order on WhatsApp
                    <Phone className="ml-2" size={20} />
                  </Button>
                </a>
              </Card>

              <Card className="border-2 p-8 hover-lift">
                <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="font-medium">Monday - Friday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="font-medium">Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Sunday</span>
                    <span className="text-destructive">Closed</span>
                  </div>
                </div>
              </Card>

              <Card className="border-2 bg-secondary/50 p-8 hover-lift">
                <h3 className="text-xl font-bold mb-3">💡 Fun Fact</h3>
                <p className="text-muted-foreground">
                  Did you know? Our Crunchy Chinchin recipe has been perfected
                  over 5 years to achieve that perfect golden crunch every time!
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="overflow-hidden border-2 hover-lift">
            <div className="bg-gradient-hero h-96 flex items-center justify-center relative">
              <div className="text-center z-10">
                <MapPin
                  className="mx-auto mb-4 text-primary"
                  size={48}
                  strokeWidth={2}
                />
                <h3 className="text-2xl font-bold mb-2">Find Us Here</h3>
                <p className="text-muted-foreground mb-4">
                  Spintex Road, Opposite Texpo Market
                  <br />
                  Accra, Ghana
                </p>
                <Button
                  variant="outline"
                  className="border-2"
                  onClick={() =>
                    window.open(
                      "https://maps.app.goo.gl/UQ8BrWjRtkhacuyE6?g_st=ipc",
                      "_blank"
                    )
                  }
                >
                  Open in Google Maps
                </Button>
              </div>
              {/* Decorative location markers */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full animate-ping" />
              <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-accent rounded-full animate-ping" />
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
