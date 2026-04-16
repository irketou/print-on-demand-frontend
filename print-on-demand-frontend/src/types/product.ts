export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  mockupUrl: string;
  availableSizes: string[];
  availableColors: string[];
  materials: string[];
}

export interface DesignState {
  imageUrl: string | null;
  source: 'upload' | 'ai' | null;
  color: string;
  size: string;
  material: string;
}

export interface CartItem extends DesignState {
  productId: string;
  quantity: number;
}
