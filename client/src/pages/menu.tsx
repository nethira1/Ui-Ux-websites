import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useProducts } from "@/hooks/use-bakery";
import { useCart } from "@/context/cart-context";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const CATEGORIES = ["All", "Cake", "Cookie", "Custom"];

export default function Menu() {
  const { data: products, isLoading } = useProducts();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = products?.filter(
    (p) => activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-16 bg-secondary/20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Menu</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Indulge in our selection of freshly baked treats, made with passion and precision.
          </p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-foreground shadow-md"
                  : "bg-white text-muted-foreground hover:bg-white/80"
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-80 bg-white rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProducts?.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-border/40"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {product.isBestseller && (
                      <span className="absolute top-4 left-4 bg-accent text-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        Bestseller
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-serif font-bold">{product.name}</h3>
                      <span className="text-xl font-bold text-primary-foreground/80">
                        ${(product.price / 100).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-6 text-sm">{product.description}</p>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full py-3 bg-secondary/30 hover:bg-primary text-foreground font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-md"
                    >
                      <Plus size={18} /> Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}
