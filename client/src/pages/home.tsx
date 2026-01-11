import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { motion } from "framer-motion";
import { ArrowRight, Star, Truck, Award, Clock } from "lucide-react";
import { Link } from "wouter";
import { useProducts, useReviews } from "@/hooks/use-bakery";
import { useCart } from "@/context/cart-context";

export default function Home() {
  const { data: products } = useProducts();
  const { data: reviews } = useReviews();
  const { addToCart } = useCart();

  const bestsellers = products?.filter((p) => p.isBestseller).slice(0, 3);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          {/* Unsplash: Bakery Hero Image */}
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2000&auto=format&fit=crop"
            alt="Delicious Cake"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>

        <div className="container-custom relative z-10 text-white pt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="uppercase tracking-widest text-primary font-semibold mb-4 block">
              Artisanal Bakery
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Baked with Love, <br />
              <span className="text-primary">Crafted to Delight</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-lg">
              Experience the magic of handcrafted cakes and cookies, baked fresh daily using the finest ingredients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/menu">
                <button className="px-8 py-4 bg-primary text-foreground font-bold rounded-full hover:bg-white transition-colors duration-300 shadow-lg shadow-primary/25">
                  Order Now
                </button>
              </Link>
              <Link href="/custom-order">
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-foreground transition-colors duration-300">
                  Custom Cakes
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Award, title: "Premium Ingredients", desc: "We use only the finest Belgian chocolate and organic vanilla." },
              { icon: Clock, title: "Baked Daily", desc: "Everything is baked fresh every single morning for maximum taste." },
              { icon: Truck, title: "Same Day Delivery", desc: "Order before 12PM for delivery straight to your doorstep." },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-2xl bg-background hover:shadow-lg transition-all duration-300 border border-border"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-foreground">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-24 bg-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-primary-foreground/60 uppercase tracking-widest font-semibold text-sm">Customer Favorites</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Our Best Sellers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestsellers?.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 bg-white text-foreground p-3 rounded-full shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary"
                  >
                    <ArrowRight />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-serif font-bold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">
                      ${(product.price / 100).toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
            )) || (
              // Loading Skeleton
              [1, 2, 3].map((n) => (
                <div key={n} className="bg-white h-96 rounded-3xl animate-pulse" />
              ))
            )}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/menu">
              <button className="btn-outline border-foreground/20 hover:bg-foreground hover:text-white">
                View Full Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Cake CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
           {/* Unsplash: Wedding Cake decorating */}
          <img 
            src="https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?q=80&w=2000&auto=format&fit=crop" 
            alt="Cake decorating" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/80" />
        </div>
        <div className="container-custom relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Dreaming of a Custom Cake?</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            From weddings to birthdays, we turn your imagination into edible art. 
            Let's design something spectacular together.
          </p>
          <Link href="/custom-order">
            <button className="px-8 py-4 bg-primary text-foreground font-bold rounded-full hover:bg-white transition-colors duration-300 shadow-lg shadow-primary/25">
              Start Designing
            </button>
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-secondary/30">
        <div className="container-custom">
          <h2 className="text-4xl font-serif font-bold text-center mb-16">Sweet Words</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews?.slice(0, 3).map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-border/50">
                <div className="flex gap-1 text-accent mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} fill="currentColor" size={16} />)}
                </div>
                <p className="text-muted-foreground italic mb-6 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/30 rounded-full flex items-center justify-center font-bold text-foreground">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-bold font-serif">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.698c.93.509 2.271.896 3.03.896 3.179 0 5.767-2.587 5.767-5.766.001-3.187-2.575-5.777-5.991-5.777zM12.061 16.025c-.802 0-1.745-.333-2.47-.738l-1.011.264.271-.989c-.439-.696-.694-1.391-.694-2.223 0-2.228 1.812-4.041 4.04-4.041 2.247 0 4.07 1.797 4.07 4.041 0 2.246-1.841 4.026-4.206 4.026z" />
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      </a>
    </div>
  );
}
