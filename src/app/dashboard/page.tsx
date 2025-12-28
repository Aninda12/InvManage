"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { InventoryOverview } from "@/components/Charts/inventory-overview";

interface User {
  id: string;
  email: string;
  name: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      } else {
        router.push('/auth/sign-in');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      router.push('/auth/sign-in');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <>
      <InventoryOverview />
    </>
  );
}