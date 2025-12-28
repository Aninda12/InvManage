"use client";

import { TrashIcon, EditIcon } from "@/assets/icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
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

export function InventoryTable() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const response = await fetch('/api/inventory');
      const data = await response.json();
      setInventory(data);
    } catch (error) {
      console.error('Failed to fetch inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await fetch(`/api/inventory/${id}`, { method: 'DELETE' });
      setInventory(inventory.filter(item => item.id !== id));
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  if (loading) {
    return <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">Loading...</div>;
  }

  return (
    <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
      <h3 className="mb-6 text-xl font-semibold text-dark dark:text-white">
        Inventory Items
      </h3>
      <Table>
        <TableHeader>
          <TableRow className="border-none bg-[#F7F9FC] dark:bg-dark-2 [&>th]:py-4 [&>th]:text-base [&>th]:text-dark [&>th]:dark:text-white">
            <TableHead className="min-w-[200px]">Item</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Min Stock</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {inventory.map((item) => (
            <TableRow key={item.id} className="border-[#eee] dark:border-dark-3">
              <TableCell>
                <h5 className="text-dark dark:text-white">{item.name}</h5>
                <p className="mt-[3px] text-body-sm font-medium text-gray-500">
                  {item.supplier}
                </p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.sku}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.category}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.quantity}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.minStock}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">₹{item.price}</p>
              </TableCell>

              <TableCell>
                <div
                  className={cn(
                    "max-w-fit rounded-full px-3.5 py-1 text-sm font-medium",
                    {
                      "bg-[#219653]/[0.08] text-[#219653]":
                        item.status === "active",
                      "bg-[#D34053]/[0.08] text-[#D34053]":
                        item.status === "low_stock",
                      "bg-[#FFA70B]/[0.08] text-[#FFA70B]":
                        item.damaged > 0,
                    },
                  )}
                >
                  {item.status === "low_stock" ? "Low Stock" : item.status === "active" ? "Active" : "Damaged"}
                </div>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">
                  {dayjs(item.lastUpdated).format("MMM DD, YYYY")}
                </p>
              </TableCell>

              <TableCell>
                <div className="flex items-center justify-end gap-x-3.5">
                  <button className="hover:text-primary">
                    <span className="sr-only">Edit Item</span>
                    <EditIcon />
                  </button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="hover:text-red-500"
                  >
                    <span className="sr-only">Delete Item</span>
                    <TrashIcon />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}