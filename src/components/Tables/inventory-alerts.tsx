"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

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

export function InventoryAlerts({ initialAlerts }: { initialAlerts?: InventoryItem[] }) {
  const [alerts, setAlerts] = useState<InventoryItem[]>(initialAlerts || []);
  const [loading, setLoading] = useState(initialAlerts ? false : true);

  useEffect(() => {
    // Only fetch if no initial data was provided (prevents duplicate calls with RSC)
    if (!initialAlerts) {
      fetchAlerts();
    }
  }, [initialAlerts]);

  const fetchAlerts = async () => {
    try {
      const response = await fetch('/api/alerts');
      const data = await response.json();
      setAlerts(data);
    } catch (error) {
      console.error('Failed to fetch alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">Loading alerts...</div>;
  }

  if (alerts.length === 0) {
    return (
      <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
        <h3 className="mb-6 text-xl font-semibold text-dark dark:text-white">
          Inventory Alerts
        </h3>
        <p className="text-green-600">No alerts at this time. All inventory levels are healthy!</p>
      </div>
    );
  }

  return (
    <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
      <h3 className="mb-6 text-xl font-semibold text-dark dark:text-white">
        Inventory Alerts ({alerts.length})
      </h3>
      <Table>
        <TableHeader>
          <TableRow className="border-none bg-[#F7F9FC] dark:bg-dark-2 [&>th]:py-4 [&>th]:text-base [&>th]:text-dark [&>th]:dark:text-white">
            <TableHead>Item</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Current Stock</TableHead>
            <TableHead>Min Stock</TableHead>
            <TableHead>Alert Type</TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead>Last Updated</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {alerts.map((item) => (
            <TableRow key={item.id} className="border-[#eee] dark:border-dark-3">
              <TableCell>
                <h5 className="text-dark dark:text-white">{item.name}</h5>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.sku}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.quantity}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.minStock}</p>
              </TableCell>

              <TableCell>
                <div className="flex flex-col gap-1">
                  {item.quantity <= item.minStock && (
                    <div className="max-w-fit rounded-full bg-[#D34053]/[0.08] px-3.5 py-1 text-sm font-medium text-[#D34053]">
                      Low Stock
                    </div>
                  )}
                  {item.damaged > 0 && (
                    <div className="max-w-fit rounded-full bg-[#FFA70B]/[0.08] px-3.5 py-1 text-sm font-medium text-[#FFA70B]">
                      Damaged: {item.damaged}
                    </div>
                  )}
                </div>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.supplier}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">
                  {dayjs(item.lastUpdated).format("MMM DD, YYYY")}
                </p>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}