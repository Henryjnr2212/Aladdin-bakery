import { Heart, Award, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import kitchenScene from "@/assets/kitchen-scene.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Homemade with Love",
      description:
        "Every snack is crafted with the same care and attention that Auntie Ethel puts into treats for her own family.",
      color: "bg-gradient-primary",
    },
    {
      icon: Award,
      title: "Quality Ingredients",
      description:
        "We source only the finest ingredients to ensure every batch meets our high standards of excellence.",
      color: "bg-gradient-warm",
    },
    {
      icon: Sparkles,
      title: "Crunchy Freshness",
      description:
        "Our treats are made fresh daily to guarantee that perfect, satisfying crunch in every single bite.",
      color: "bg-gradient-primary",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <FloatingElements type="snacks" />

      {/* Header Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent-foreground font-medium text-sm mb-6 animate-fade-in-up">
            ✨ Our Story
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            About <span className="gradient-text">Aladdin Bakery</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
            Where passion meets tradition, and every snack tells a story of love
            and dedication.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative animate-fade-in-up">
              <div className="relative z-10">
                <img
                  src={kitchenScene}
                  alt="Auntie Ethel's Kitchen - Where the magic happens"
                  className="w-full rounded-3xl shadow-2xl hover-lift"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            </div>

            {/* Story Text */}
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-4xl font-bold">
                The Story of <span className="gradient-text">Aladdin Bakery</span>
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  It all began in a small, warm kitchen on Spintex Road, where
                  Auntie Ethel discovered her passion for creating the perfect
                  crunch. What started as making treats for family and friends
                  quickly became a beloved neighborhood tradition.
                </p>
                <p>
                  With years of perfecting her craft, Auntie Ethel founded
                  Aladdin Bakery & Snack Bar with a simple mission: to share the
                  joy of homemade snacks made with love, quality, and a whole lot
                  of care.
                </p>
                <p>
                  Every batch of our signature Crunchy Chinchin and other treats
                  is prepared using time-tested recipes and the finest
                  ingredients. We believe that the best snacks are the ones made
                  with passion, and that's exactly what you'll taste in every
                  bite.
                </p>
                <p className="font-semibold text-foreground">
                  "The best Fridays don't just end with a crunch—they're filled
                  with moments of pure, delicious joy."
                  <br />
                  <span className="text-sm text-muted-foreground">
                    — Auntie Ethel, Founder
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="gradient-text">Core Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Three simple principles guide everything we do at Aladdin Bakery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="hover-lift border-2 overflow-hidden group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-20 h-20 ${value.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <value.icon
                      className="text-primary-foreground"
                      size={36}
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-primary text-primary-foreground p-12 md:p-16 text-center hover-lift border-0 shadow-2xl">
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-primary-foreground" size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-xl md:text-2xl leading-relaxed text-primary-foreground/95">
                To bring joy to every home in Ghana and beyond through our
                delicious, homemade treats. We're committed to maintaining the
                highest quality standards while keeping the warmth and love of
                home cooking in every product we make.
              </p>
              <div className="pt-6 flex flex-wrap gap-4 justify-center text-sm font-medium">
                <div className="px-6 py-3 bg-primary-foreground/20 rounded-full backdrop-blur-sm">
                  🌟 Quality First
                </div>
                <div className="px-6 py-3 bg-primary-foreground/20 rounded-full backdrop-blur-sm">
                  💚 Made with Love
                </div>
                <div className="px-6 py-3 bg-primary-foreground/20 rounded-full backdrop-blur-sm">
                  🎯 Customer Satisfaction
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
          </div>

          <div className="space-y-8">
            {[
              {
                year: "2019",
                title: "The Beginning",
                description:
                  "Auntie Ethel starts making chinchin for family and friends from her home kitchen.",
              },
              {
                year: "2021",
                title: "Growing Demand",
                description:
                  "Word spreads through the neighborhood, and orders begin pouring in from all over Spintex.",
              },
              {
                year: "2023",
                title: "Aladdin Bakery is Born",
                description:
                  "Official launch of Aladdin Bakery & Snack Bar, expanding our product line and reach.",
              },
              {
                year: "2025",
                title: "Looking Forward",
                description:
                  "Continuing to grow while maintaining our commitment to quality and homemade goodness.",
              },
            ].map((milestone, index) => (
              <div
                key={index}
                className="flex gap-6 items-start animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center font-bold text-primary-foreground shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {milestone.year}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
