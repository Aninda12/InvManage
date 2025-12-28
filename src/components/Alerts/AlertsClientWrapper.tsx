"use client";

import { useState } from "react";
import { InventoryAlerts } from "@/components/Tables/inventory-alerts";

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minStock: number;
  maxStock: number;
  price: number;
  supplier: string;
  lastUpdated: string;
  salesVelocity: number;
  profitMargin: number;
  damaged: number;
  status: string;
}

export default function AlertsClientWrapper({ initialAlerts }: { initialAlerts?: InventoryItem[] }) {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => setRefreshKey((k) => k + 1);

  return (
    <>
      <div className="flex justify-end">
        <button
          onClick={handleRefresh}
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-center font-medium text-white hover:bg-opacity-90"
        >
          Refresh Alerts
        </button>
      </div>

      <div className="space-y-10">
        <InventoryAlerts key={refreshKey} initialAlerts={initialAlerts} />
      </div>
    </>
  );
}