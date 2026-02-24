'use client';

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LocalStorageKeys, PublicRoutes } from "@/models/enums";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useGlobalContext } from "@/store/context";
import { CartResponse, StoreConfigApiResponse } from "@/models/types";
import { getStoreConfig, listCartItems } from "@/services";

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { storeConfig, setStoreConfig, cartData, setCartData } = useGlobalContext();

  useEffect(() => {
    const dontHasToken = !localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) && !localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN);
    
    if (dontHasToken) {
      router.push(PublicRoutes.LOGIN);
    } else {
      const storeConfigNotCached = Object.keys(storeConfig).every((key) => storeConfig[key as keyof StoreConfigApiResponse] === undefined);
  
      const cartDataNotCached = Object.keys(cartData).every((key) => cartData[key as keyof CartResponse] === undefined);

      if (storeConfigNotCached) {
        async function fetchStoreConfig() {
          const storeConfigResponse = await getStoreConfig();
          setStoreConfig(storeConfigResponse);
        }

        fetchStoreConfig();
      }

      if (cartDataNotCached) {
        async function fetchCartData() {
          const cartDataResponse = await listCartItems();
          setCartData(cartDataResponse);
        }

        fetchCartData();
      }
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-(--background) font-sans">
      <Header />
      <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}
