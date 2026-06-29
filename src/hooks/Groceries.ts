import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import type { GroceryItem } from "../types/type";

export const useFetchGroceries = () => {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get<{ products: GroceryItem[] }>('https://dummyjson.com/products');
     
      const groceryCategories = ["groceries", "beauty", "fragrances"];
      const filtered = res.data.products?.filter(p => groceryCategories.includes(p.category));
      setItems(filtered || []);
    } catch (err) {
      console.error("Data load tracking failed", err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { items, loading };
};
