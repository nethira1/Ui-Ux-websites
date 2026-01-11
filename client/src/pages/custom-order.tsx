import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useCreateCustomOrder } from "@/hooks/use-bakery";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCustomOrderSchema, type InsertCustomOrder } from "@shared/schema";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar, Cake, PenTool, CheckCircle2 } from "lucide-react";
import { useLocation } from "wouter";

const STEPS = [
  { id: 1, title: "Contact", icon: PenTool },
  { id: 2, title: "Details", icon: Calendar },
  { id: 3, title: "Design", icon: Cake },
];

export default function CustomOrder() {
  const [step, setStep] = useState(1);
  const { mutate, isPending } = useCreateCustomOrder();
  const [_, setLocation] = useLocation();

  const form = useForm<InsertCustomOrder>({
    resolver: zodResolver(insertCustomOrderSchema),
    defaultValues: {
      customerName: "",
      email: "",
      phone: "",
      date: "",
      flavor: "",
      size: "",
      designDescription: "",
    }
  });

  const onSubmit = (data: InsertCustomOrder) => {
    mutate(data, {
      onSuccess: () => {
        setStep(4); // Success step
      }
    });
  };

  const nextStep = async () => {
    const fields = step === 1 
      ? ['customerName', 'email', 'phone'] 
      : step === 2 
      ? ['date', 'flavor', 'size'] 
      : [];
    
    const valid = await form.trigger(fields as any);
    if (valid) setStep(s => s + 1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 container-custom pt-32 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-serif font-bold mb-4">Design Your Dream Cake</h1>
            <p className="text-muted-foreground">Tell us about your vision, and we'll bring it to life.</p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-between mb-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-secondary/30 -z-10 -translate-y-1/2 rounded-full" />
            <div className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-500" 
                 style={{ width: `${((step - 1) / (STEPS.length)) * 100}%` }} />
            
            {STEPS.map((s) => (
              <div key={s.id} className={`flex flex-col items-center gap-2 bg-background px-4 ${step >= s.id ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                  step >= s.id 
                    ? 'bg-primary border-primary text-foreground shadow-lg' 
                    : 'bg-white border-muted text-muted-foreground'
                }`}>
                  <s.icon size={20} />
                </div>
                <span className="text-sm font-bold">{s.title}</span>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-border/50">
            {step === 4 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4">Inquiry Received!</h2>
                <p className="text-muted-foreground mb-8">
                  Thank you for contacting us. Our cake artists will review your request and get back to you within 24 hours to discuss details and pricing.
                </p>
                <Button onClick={() => setLocation("/")} className="btn-primary">
                  Return Home
                </Button>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-serif font-bold mb-6">Contact Information</h2>
                      <div className="space-y-4">
                        <div>
                          <Label>Your Name</Label>
                          <Input {...form.register("customerName")} placeholder="John Doe" className="mt-1" />
                          {form.formState.errors.customerName && <p className="text-red-500 text-sm mt-1">{form.formState.errors.customerName.message}</p>}
                        </div>
                        <div>
                          <Label>Email Address</Label>
                          <Input {...form.register("email")} type="email" placeholder="john@example.com" className="mt-1" />
                          {form.formState.errors.email && <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>}
                        </div>
                        <div>
                          <Label>Phone Number</Label>
                          <Input {...form.register("phone")} placeholder="(555) 123-4567" className="mt-1" />
                          {form.formState.errors.phone && <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-serif font-bold mb-6">Event Details</h2>
                      <div className="space-y-4">
                        <div>
                          <Label>Date Needed</Label>
                          <Input {...form.register("date")} type="date" className="mt-1" />
                          {form.formState.errors.date && <p className="text-red-500 text-sm mt-1">{form.formState.errors.date.message}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Flavor Preference</Label>
                            <select {...form.register("flavor")} className="w-full mt-1 px-3 py-2 bg-background border rounded-md">
                              <option value="">Select Flavor</option>
                              <option value="Vanilla Bean">Vanilla Bean</option>
                              <option value="Dark Chocolate">Dark Chocolate</option>
                              <option value="Red Velvet">Red Velvet</option>
                              <option value="Lemon Zest">Lemon Zest</option>
                              <option value="Carrot Cake">Carrot Cake</option>
                            </select>
                            {form.formState.errors.flavor && <p className="text-red-500 text-sm mt-1">{form.formState.errors.flavor.message}</p>}
                          </div>
                          <div>
                            <Label>Serving Size</Label>
                            <select {...form.register("size")} className="w-full mt-1 px-3 py-2 bg-background border rounded-md">
                              <option value="">Select Size</option>
                              <option value="Small (6-8 ppl)">Small (6-8 ppl)</option>
                              <option value="Medium (12-15 ppl)">Medium (12-15 ppl)</option>
                              <option value="Large (20-25 ppl)">Large (20-25 ppl)</option>
                              <option value="Tiered (30+ ppl)">Tiered (30+ ppl)</option>
                            </select>
                            {form.formState.errors.size && <p className="text-red-500 text-sm mt-1">{form.formState.errors.size.message}</p>}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-serif font-bold mb-6">Design Vision</h2>
                      <div>
                        <Label>Describe your dream cake</Label>
                        <Textarea 
                          {...form.register("designDescription")} 
                          placeholder="Themes, colors, specific decorations, writing on cake..." 
                          className="mt-1 h-32" 
                        />
                        {form.formState.errors.designDescription && <p className="text-red-500 text-sm mt-1">{form.formState.errors.designDescription.message}</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between pt-6 border-t mt-8">
                  {step > 1 && (
                    <Button type="button" variant="outline" onClick={() => setStep(s => s - 1)}>
                      Back
                    </Button>
                  )}
                  {step < 3 ? (
                    <Button type="button" onClick={nextStep} className="ml-auto btn-primary">
                      Next Step
                    </Button>
                  ) : (
                    <Button type="submit" disabled={isPending} className="ml-auto btn-primary">
                      {isPending ? "Submitting..." : "Submit Inquiry"}
                    </Button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
