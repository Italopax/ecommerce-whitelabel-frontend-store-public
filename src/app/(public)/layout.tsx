'use client';

import { LocalStorageKeys, PublicRoutes } from "@/models/enums";
import { CartResponse, StoreConfigApiResponse } from "@/models/types";
import { getStoreConfig, listCartItems } from "@/services";
import { useGlobalContext } from "@/store/context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { storeConfig, setStoreConfig, cartData, setCartData } = useGlobalContext();

  useEffect(() => {
    const hasToken = localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) || localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN);
    const routeUnableToLoggedUsers = [PublicRoutes.LOGIN, PublicRoutes.CREATE_ACCOUNT, PublicRoutes.RECOVER_PASSWORD];

    if (hasToken && routeUnableToLoggedUsers.includes(window.location.pathname as PublicRoutes)) {
      router.push(PublicRoutes.PRODUCTS);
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
    children
  );
}
