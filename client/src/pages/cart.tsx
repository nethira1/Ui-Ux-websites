import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useCart } from "@/context/cart-context";
import { useCreateOrder } from "@/hooks/use-bakery";
import { Trash2, Minus, Plus, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Schema specifically for the checkout form part
const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone needed"),
  address: z.string().min(5, "Address required"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { mutate, isPending } = useCreateOrder();
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = (data: CheckoutForm) => {
    if (items.length === 0) return;

    mutate({
      ...data,
      items: items.map(i => ({ productId: i.id, quantity: i.quantity, name: i.name, price: i.price })),
      total: total,
    }, {
      onSuccess: () => {
        clearCart();
        // Ideally redirect to success page, but simple alert/toast works here too (handled by hook)
      }
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center container-custom">
          <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
            <CreditCard size={40} className="text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Looks like you haven't made your choice yet.</p>
          <Link href="/menu">
            <Button className="btn-primary">Browse Menu</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-24 container-custom">
        <h1 className="text-4xl font-serif font-bold mb-12">Your Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Cart Items */}
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border/50">
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <h3 className="font-serif font-bold text-lg">{item.name}</h3>
                    <p className="font-bold text-primary-foreground/80">${((item.price * item.quantity) / 100).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-secondary/20 rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-600 p-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-border h-fit sticky top-24">
            <h2 className="text-2xl font-serif font-bold mb-6">Delivery Details</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input {...register("customerName")} className="mt-1" />
                {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Email</Label>
                  <Input {...register("email")} type="email" className="mt-1" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input {...register("phone")} className="mt-1" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>
              <div>
                <Label>Delivery Address</Label>
                <Textarea {...register("address")} className="mt-1" />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
              </div>

              <div className="border-t pt-4 mt-6">
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${(total / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-muted-foreground">Delivery</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-xl font-bold font-serif mb-6">
                  <span>Total</span>
                  <span>${(total / 100).toFixed(2)}</span>
                </div>
                
                <Button type="submit" disabled={isPending} className="w-full btn-primary h-12 text-lg">
                  {isPending ? "Placing Order..." : "Confirm Order"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
