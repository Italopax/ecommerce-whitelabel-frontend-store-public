'use client'

import { LocalStorageKeys } from "@/models/enums";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem(LocalStorageKeys.ACCESS_TOKEN) || localStorage.getItem(LocalStorageKeys.REFRESH_TOKEN)) {
      router.push('/produtos');
    } else {
      router.push('/login');
    }
  }, []);
}
