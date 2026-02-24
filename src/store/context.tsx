'use client';

import { createContext, useContext, useState } from 'react';
import { CartResponse, Product, RecoveryPasswordStore, StoreConfigApiResponse } from '@/models/types';

type GlobalContextType = {
  recoveryPasswordData: RecoveryPasswordStore;
  setRecoveryPasswordData: (data: RecoveryPasswordStore) => void;
  storeConfig: StoreConfigApiResponse;
  setStoreConfig: (data: StoreConfigApiResponse) => void;
  products: Product[];
  setProducts: (data: Product[]) => void;
  cartData: CartResponse;
  setCartData: (data: CartResponse) => void;
  getCartData: boolean;
  setGetCartData: (data: boolean) => void;
};

const GlobalContext = createContext<GlobalContextType>({
  recoveryPasswordData: { email: "" },
  setRecoveryPasswordData: () => {},
  storeConfig: {
    storeName: undefined,
    logoUrl: undefined,
    description: undefined,
    contactPhone: undefined,
    contactEmail: undefined,
    primaryColor: undefined,
    secondaryColor: undefined,
    shippingFee: undefined,
  },
  setStoreConfig: () => {},
  products: [],
  setProducts: () => {},
  cartData: {
    cartItems: [],
    id: "",
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: new Date(),
    userId: "",
  },
  setCartData: () => {},
  getCartData: false,
  setGetCartData: () => {},
});

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [recoveryPasswordData, setRecoveryPasswordData] = useState<RecoveryPasswordStore>({ email: "" });

  const [storeConfig, setStoreConfig] = useState<StoreConfigApiResponse>({
    storeName: undefined,
    logoUrl: undefined,
    description: undefined,
    contactPhone: undefined,
    contactEmail: undefined,
    primaryColor: undefined,
    secondaryColor: undefined,
    shippingFee: undefined,
  });

  const [products, setProducts] = useState<Product[]>([]);

  const [cartData, setCartData] = useState<CartResponse>({
    cartItems: undefined,
    id: undefined,
    createdAt: undefined,
    updatedAt: undefined,
    deletedAt: undefined,
    userId: undefined,
  });

  const [getCartData, setGetCartData] = useState<boolean>(false);

  return (
    <GlobalContext.Provider value={{
      recoveryPasswordData,
      setRecoveryPasswordData,
      storeConfig,
      setStoreConfig,
      products,
      setProducts,
      cartData,
      setCartData,
      getCartData,
      setGetCartData,
    }}>
      {children}
    </GlobalContext.Provider>
  );
}

export const useGlobalContext = () => useContext(GlobalContext);