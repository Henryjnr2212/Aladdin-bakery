import { ArrowRight, Star, Package, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import heroImage from "@/assets/hero-chinchin.jpg";
import coconutChips from "@/assets/coconut-chips.jpg";
import snackVariety from "@/assets/snack-variety.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <FloatingElements type="snacks" />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6 animate-fade-in-up">
              <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent-foreground font-medium text-sm">
                ✨ Homemade with Love
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                The Best Fridays End With{" "}
                <span className="gradient-text">A Crunch!</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience the irresistible taste of our signature Crunchy
                Chinchin and other homemade treats. Every bite is crafted with
                quality ingredients and a whole lot of love.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="https://wa.me/233241924649"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className="bg-gradient-primary text-primary-foreground hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl animate-bounce-soft"
                  >
                    Order on WhatsApp
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:bg-secondary border-2"
                  onClick={() =>
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  View Products
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">
                    Quality Ingredients
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">Fresh</div>
                  <div className="text-sm text-muted-foreground">
                    Daily Batches
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-3xl font-bold text-accent">
                    <Star size={28} className="fill-accent" />
                    5.0
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Customer Rating
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10 animate-float">
                <img
                  src={heroImage}
                  alt="Aladdin Bakery Crunchy Chinchin Product"
                  className="w-full rounded-3xl shadow-2xl hover-lift"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="gradient-text">Signature Treats</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our range of delicious homemade snacks, carefully crafted
              to bring joy to every moment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <Card className="hover-lift border-2 overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={heroImage}
                  alt="Crunchy Chinchin"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  Bestseller
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Crunchy Chinchin</h3>
                <p className="text-muted-foreground mb-4">
                  Our signature golden-brown chinchin, perfectly crispy and
                  irresistibly delicious.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-accent">
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                  </div>
                  <span className="font-semibold">Popular</span>
                </div>
              </CardContent>
            </Card>

            {/* Product Card 2 */}
            <Card className="hover-lift border-2 overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={coconutChips}
                  alt="Coconut Chips"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Coconut Chips</h3>
                <p className="text-muted-foreground mb-4">
                  Light, crispy coconut chips that melt in your mouth with every
                  bite.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-accent">
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                  </div>
                  <span className="font-semibold">Fresh</span>
                </div>
              </CardContent>
            </Card>

            {/* Product Card 3 */}
            <Card className="hover-lift border-2 overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={snackVariety}
                  alt="Mixed Treats"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  Variety
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Mixed Treats</h3>
                <p className="text-muted-foreground mb-4">
                  A delightful assortment of our best homemade snacks in one
                  perfect package.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-accent">
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                    <Star size={16} className="fill-accent" />
                  </div>
                  <span className="font-semibold">Best Value</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose <span className="gradient-text">Aladdin Bakery</span>?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover-lift border-2">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="text-primary-foreground" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Made with Love</h3>
              <p className="text-muted-foreground">
                Every batch is prepared with care and passion, just like
                homemade treats should be.
              </p>
            </Card>

            <Card className="text-center p-8 hover-lift border-2">
              <div className="w-16 h-16 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Package className="text-accent-foreground" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Quality Ingredients</h3>
              <p className="text-muted-foreground">
                We use only the finest ingredients to ensure every bite is
                perfectly delicious.
              </p>
            </Card>

            <Card className="text-center p-8 hover-lift border-2">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Star className="text-primary-foreground fill-primary-foreground" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Crunchy Freshness</h3>
              <p className="text-muted-foreground">
                Fresh daily batches guarantee the perfect crunch in every single
                bite.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl animate-float">🥨</div>
          <div className="absolute top-20 right-20 text-6xl animate-float-delay">🍪</div>
          <div className="absolute bottom-10 left-1/4 text-6xl animate-float">🥐</div>
          <div className="absolute bottom-20 right-1/3 text-6xl animate-float-delay">🧁</div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience the Crunch?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Order now and taste the difference that homemade quality makes.
            Perfect for snacking, sharing, or treating yourself!
          </p>
          <a
            href="https://wa.me/233241924649"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              variant="secondary"
              className="hover:scale-105 transition-transform duration-300 shadow-xl text-lg px-8 py-6 animate-bounce-soft"
            >
              Order on WhatsApp Now
              <ArrowRight className="ml-2" size={24} />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
