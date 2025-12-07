import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Product } from "@/types/product";

interface UseProductsParams {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}

interface ProductsResult {
  products: Product[];
  total: number;
  totalPages: number;
}

export function useProducts({ 
  search = "", 
  category = "", 
  page = 1, 
  limit = 6 
}: UseProductsParams = {}) {
  return useQuery({
    queryKey: ["products", search, category, page, limit],
    queryFn: async (): Promise<ProductsResult> => {
      let query = supabase.from("products").select("*", { count: "exact" });

      if (search) {
        query = query.ilike("name", `%${search}%`);
      }

      if (category) {
        query = query.eq("category", category);
      }

      const from = (page - 1) * limit;
      const to = from + limit - 1;

      query = query.range(from, to).order("created_at", { ascending: false });

      const { data, error, count } = await query;

      if (error) throw error;

      return {
        products: data as Product[],
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      };
    },
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async (): Promise<Product | null> => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as Product | null;
    },
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async (): Promise<string[]> => {
      const { data, error } = await supabase
        .from("products")
        .select("category");

      if (error) throw error;

      const categories = [...new Set(data.map((p) => p.category))];
      return categories.sort();
    },
  });
}
