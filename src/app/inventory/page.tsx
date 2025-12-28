"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { InventoryTable } from "@/components/Tables/inventory-table";
import { InventoryForm } from "@/components/Tables/inventory-form";

import { Metadata } from "next";
import { useState } from "react";

const InventoryPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleItemAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <>
      <Breadcrumb pageName="Inventory Management" />

      <div className="space-y-10">
        <InventoryForm onItemAdded={handleItemAdded} />
        <InventoryTable key={refreshKey} />
      </div>
    </>
  );
};

export default InventoryPage;