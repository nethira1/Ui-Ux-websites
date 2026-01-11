import { Cake, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Cake className="w-8 h-8 text-primary" />
            <span className="font-serif text-2xl font-bold">Sweet Delights</span>
          </div>
          <p className="text-background/70 leading-relaxed">
            Baked with love, crafted to delight. We use only the finest ingredients
            to create memories that taste as good as they look.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif text-xl mb-6 text-primary">Explore</h3>
          <ul className="space-y-3">
            <li><Link href="/menu" className="hover:text-primary transition-colors">Our Menu</Link></li>
            <li><Link href="/custom-order" className="hover:text-primary transition-colors">Custom Cakes</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/cart" className="hover:text-primary transition-colors">Track Order</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-xl mb-6 text-primary">Visit Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
              <span className="text-background/80">123 Baker Street,<br />Sweet City, SC 90210</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span className="text-background/80">+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span className="text-background/80">hello@sweetdelights.com</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="font-serif text-xl mb-6 text-primary">Opening Hours</h3>
          <ul className="space-y-2 text-background/80">
            <li className="flex justify-between">
              <span>Mon - Fri</span>
              <span>8:00 AM - 8:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday</span>
              <span>9:00 AM - 9:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span>10:00 AM - 6:00 PM</span>
            </li>
          </ul>
          <div className="flex gap-4 mt-8">
            <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-foreground transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-foreground transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-foreground transition-all">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="container-custom mt-16 pt-8 border-t border-background/10 text-center text-background/50 text-sm">
        <p>&copy; {new Date().getFullYear()} Sweet Delights Bakery. All rights reserved.</p>
      </div>
    </footer>
  );
}
