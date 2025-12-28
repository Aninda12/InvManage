"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { InventoryAnalytics } from "@/components/Charts/inventory-analytics";

import { useState } from "react";

const AnalyticsPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <>
      <Breadcrumb pageName="Inventory Analytics" />

      <div className="space-y-10">
        <div className="flex justify-end">
          <button
            onClick={handleRefresh}
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-center font-medium text-white hover:bg-opacity-90"
          >
            Refresh Data
          </button>
        </div>
        <InventoryAnalytics key={refreshKey} />
      </div>
    </>
  );
};

export default AnalyticsPage;