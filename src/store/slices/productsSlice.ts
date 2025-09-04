import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  category: 'Finished' | 'Semi-finished' | 'Raw material';
  expiryDate: string;
  cost: number;
}

interface ProductsState {
  products: Product[];
  searchQuery: string;
}

const initialState: ProductsState = {
  products: [
    {
      id: '1',
      name: 'Product 1',
      category: 'Finished',
      expiryDate: '2024-12-31',
      cost: 2300,
    },
    {
      id: '2',
      name: 'Product 2',
      category: 'Semi-finished',
      expiryDate: '2024-11-15',
      cost: 2300,
    },
    {
      id: '3',
      name: 'Product 3',
      category: 'Semi-finished',
      expiryDate: '2024-10-20',
      cost: 2300,
    },
    {
      id: '4',
      name: 'Product 4',
      category: 'Raw material',
      expiryDate: '2025-01-10',
      cost: 2300,
    },
    {
      id: '5',
      name: 'Product 5',
      category: 'Finished',
      expiryDate: '2024-12-25',
      cost: 2300,
    },
    {
      id: '6',
      name: 'Product 6',
      category: 'Semi-finished',
      expiryDate: '2025-02-14',
      cost: 2300,
    },
  ],
  searchQuery: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Omit<Product, 'id'>>) => {
      const newProduct: Product = {
        ...action.payload,
        id: Date.now().toString(),
      };
      state.products.push(newProduct);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { addProduct, setSearchQuery } = productsSlice.actions;
export default productsSlice.reducer;