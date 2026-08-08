import { create } from "zustand";

export interface Product {
  id: string;
  name: string;
  category: string;
  inStock: boolean;
  reviewsCount: number;
  price: number;
  originalPrice: number;
  imageUrl: string;
  isNew?: boolean;
}
interface ProductState {
  data: Product[];
  deleteProduct: (id: string) => void;
}

export const useProduct = create<ProductState>((set) => ({
    data: [
      {
        id: 'np-1',
        name: 'EXCITING MSI MECH 15 Custom Gaming Laptop',
        category: 'laptop',
        inStock: true,
        reviewsCount: 4,
        price: 499.00,
        originalPrice: 599.00,
        imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
        isNew: true
      },
      {
        id: 'np-2',
        name: 'EXCITING MSI MAG Codex 5 Gaming PC',
        category: 'desktop',
        inStock: true,
        reviewsCount: 2,
        price: 899.00,
        originalPrice: 999.00,
        imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
        isNew: true
      },
      {
        id: 'np-3',
        name: 'EXCITING MSI GF63 Thin Gaming Laptop',
        category: 'laptop',
        inStock: true,
        reviewsCount: 8,
        price: 699.00,
        originalPrice: 999.00,
        imageUrl: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
        isNew: true
      },

      // Custom Builds (Zip Payment section)
      {
        id: 'cb-1',
        name: 'CHARLIE V6 Custom Gaming PC',
        category: 'custom_build',
        inStock: true,
        reviewsCount: 12,
        price: 1299.00,
        originalPrice: 1499.00,
        imageUrl: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'cb-2',
        name: 'BRAVO V6 Custom Gaming Tower',
        category: 'custom_build',
        inStock: true,
        reviewsCount: 5,
        price: 1099.00,
        originalPrice: 1299.00,
        imageUrl: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'cb-3',
        name: 'ALPHA V6 High Performance PC',
        category: 'custom_build',
        inStock: true,
        reviewsCount: 9,
        price: 1599.00,
        originalPrice: 1799.00,
        imageUrl: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=600&q=80'
      },

      // Gaming Monitors
      {
        id: 'mon-1',
        name: 'MSI Optix G271 Curved Gaming Monitor 144Hz',
        category: 'monitor',
        inStock: true,
        reviewsCount: 15,
        price: 249.00,
        originalPrice: 299.00,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'mon-2',
        name: 'MSI Oculux NXG253R Esports Gaming Monitor',
        category: 'monitor',
        inStock: true,
        reviewsCount: 7,
        originalPrice: 499.00,
        price: 389.00,
        imageUrl: 'https://images.unsplash.com/photo-1551645120-d70bfe84c826?auto=format&fit=crop&w=600&q=80'
      },
      // Laptops
      {
        id: 'lap-1',
        name: 'MSI Katana GF66 Gaming Laptop',
        category: 'laptop',
        inStock: true,
        reviewsCount: 24,
        price: 1199.00,
        originalPrice: 1299.00,
        imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
        isNew: true
      },
      {
        id: 'lap-2',
        name: 'MSI Raider GE76 High Performance Laptop',
        category: 'laptop',
        inStock: false,
        reviewsCount: 45,
        originalPrice: 2699.00,
        price: 2499.00,
        imageUrl: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80'
      },

      // Desktops
      {
        id: 'desk-1',
        name: 'MSI Aegis RS Gaming Desktop',
        category: 'desktop',
        inStock: true,
        reviewsCount: 18,
        price: 1899.00,
        originalPrice: 1999.00,
        imageUrl: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80',
        isNew: true
      },
      {
        id: 'desk-2',
        name: 'MSI Trident X Compact Gaming PC',
        category: 'desktop',
        inStock: true,
        reviewsCount: 31,
        price: 2199.00,
        originalPrice: 3299.00,
        imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80'
      },

      // Custom Builds
      {
        id: 'cb-4',
        name: 'DELTA V6 Liquid Cooled Custom PC',
        category: 'custom_build',
        inStock: true,
        reviewsCount: 8,
        price: 1899.00,
        originalPrice: 2099.00,
        imageUrl: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=600&q=80'
      },
      // Gaming Monitors
      {
        id: 'mon-3',
        name: 'MSI Artymis 343CQR Ultrawide Monitor',
        category: 'monitor',
        inStock: true,
        reviewsCount: 56,
        price: 799.00,
        originalPrice: 999.00,
        imageUrl: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?auto=format&fit=crop&w=600&q=80',
        isNew: true
      },
      {
        id: 'mon-4',
        name: 'MSI Optix MAG274QRF-QD 165Hz',
        category: 'monitor',
        inStock: true,
        reviewsCount: 112,
        price: 449.00,
        originalPrice: 499.00,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'laewp-1',
        name: 'MSI Katana GF66 Gaming Laptop',
        category: 'laptop',
        inStock: true,
        reviewsCount: 24,
        price: 1199.00,
        originalPrice: 1299.00,
        imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
        isNew: true
      }
    ],
    deleteProduct: (id: string) => set((state) => ({
        data: state.data.filter((product)=>product.id != id)
    })),
}))