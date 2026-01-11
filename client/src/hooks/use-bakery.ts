import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertOrder, type InsertCustomOrder } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

// ============================================
// DATA FETCHING HOOKS
// ============================================

export function useProducts() {
  return useQuery({
    queryKey: [api.products.list.path],
    queryFn: async () => {
      const res = await fetch(api.products.list.path);
      if (!res.ok) throw new Error("Failed to fetch products");
      return api.products.list.responses[200].parse(await res.json());
    },
  });
}

export function useReviews() {
  return useQuery({
    queryKey: [api.reviews.list.path],
    queryFn: async () => {
      const res = await fetch(api.reviews.list.path);
      if (!res.ok) throw new Error("Failed to fetch reviews");
      return api.reviews.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// MUTATION HOOKS
// ============================================

export function useCreateOrder() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (orderData: InsertOrder) => {
      const res = await fetch(api.orders.create.path, {
        method: api.orders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create order");
      }
      
      return api.orders.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Order Placed!",
        description: "We've received your delicious order.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Order Failed",
        description: error.message,
      });
    },
  });
}

export function useCreateCustomOrder() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (customOrderData: InsertCustomOrder) => {
      const res = await fetch(api.customOrders.create.path, {
        method: api.customOrders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customOrderData),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit inquiry");
      }

      return api.customOrders.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent!",
        description: "We'll be in touch about your dream cake soon.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error.message,
      });
    },
  });
}
