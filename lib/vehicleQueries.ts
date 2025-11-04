// lib/queries.ts
import { loadNDJSONDataWithCompatibility } from './ndjson-utils';

let shoesData: any[] = [];

const loadShoesData = async (): Promise<any[]> => {
  if (shoesData.length === 0) {
    shoesData = await loadNDJSONDataWithCompatibility();
  }
  return shoesData;
};

// Update your existing queries to use the new image helper
export const getAllShoes = async (price?: string | null): Promise<any[] | undefined> => {
  try {
    const allShoes = await loadShoesData();
    let filteredShoes = [...allShoes];
    
    if (price === "999") {
      filteredShoes = filteredShoes.filter(shoe => shoe.price === 999);
    } else if (price === "499") {
      filteredShoes = filteredShoes.filter(shoe => shoe.price === 499);
    }
    
    filteredShoes.sort((a, b) => a.orderNumber - b.orderNumber);
    return filteredShoes;
  } catch (error) {
    console.error("Error fetching shoes:", error);
    return undefined;
  }
};

export const getShoeById = async (id: string): Promise<any | undefined> => {
  try {
    const allShoes = await loadShoesData();
    const shoe = allShoes.find(shoe => shoe._id === id);
    
    if (!shoe) {
      console.warn(`No shoe found for ID: ${id}`);
      return undefined;
    }
    
    return shoe;
  } catch (error) {
    console.error("Error fetching shoe by ID:", error);
    return undefined;
  }
};

export const searchShoes = async (keyword: string): Promise<any[] | undefined> => {
  try {
    const allShoes = await loadShoesData();
    const searchTerm = keyword.toLowerCase();
    
    const filteredShoes = allShoes.filter(shoe => 
      shoe.productName?.toLowerCase().includes(searchTerm) ||
      shoe.description?.toLowerCase().includes(searchTerm) ||
      shoe._id?.toLowerCase().includes(searchTerm)
    );
    
    return filteredShoes;
  } catch (error) {
    console.error("Error searching shoes:", error);
    return undefined;
  }
};

export const getShoesByPriceRange = async (min: number, max: number): Promise<any[] | undefined> => {
  try {
    const allShoes = await loadShoesData();
    const filteredShoes = allShoes.filter(shoe => 
      shoe.price >= min && shoe.price <= max
    );
    
    return filteredShoes.sort((a, b) => a.orderNumber - b.orderNumber);
  } catch (error) {
    console.error("Error fetching shoes by price range:", error);
    return undefined;
  }
};

export const getShoesWithBOGO = async (): Promise<any[] | undefined> => {
  try {
    const allShoes = await loadShoesData();
    const filteredShoes = allShoes.filter(shoe => 
      shoe.buyOneGetOne === true
    );
    
    return filteredShoes.sort((a, b) => a.orderNumber - b.orderNumber);
  } catch (error) {
    console.error("Error fetching BOGO shoes:", error);
    return undefined;
  }
};

export const getAvailableSizes = async (): Promise<number[]> => {
  try {
    const allShoes = await loadShoesData();
    const allSizes = allShoes.flatMap(shoe => shoe.sizes || []);
    return [...new Set(allSizes)].sort((a, b) => a - b);
  } catch (error) {
    console.error("Error fetching available sizes:", error);
    return [];
  }
};

// Cart functionality
export const addToCart = (shoe: any) => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  if (!cart.some((item: any) => item._id === shoe._id)) {
    const updatedCart = [...cart, { ...shoe, quantity: 1 }];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }
};

export const getCart = (): any[] => {
  if (typeof window !== 'undefined') {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  }
  return [];
};

export const removeFromCart = (id: string) => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const updatedCart = cart.filter((item: any) => item._id !== id);
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};

export const updateCartQuantity = (id: string, quantity: number) => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const updatedCart = cart.map((item: any) => 
    item._id === id ? { ...item, quantity } : item
  );
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};

// Export the image helper for components that need it
