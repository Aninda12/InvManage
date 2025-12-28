"use client";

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

export function InventoryOverview() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [alerts, setAlerts] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();

    const handler = () => fetchData();
    window.addEventListener('auth:changed', handler);

    return () => window.removeEventListener('auth:changed', handler);
  }, []);

  const fetchData = async () => {
    try {
      const [inventoryRes, alertsRes] = await Promise.all([
        fetch('/api/inventory'),
        fetch('/api/alerts')
      ]);
      const inventoryData = await inventoryRes.json();
      const alertsData = await alertsRes.json();
      setInventory(inventoryData);
      setAlerts(alertsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading inventory overview...</div>;
  }

  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(item => item.status === 'low_stock').length;
  const totalDamaged = inventory.reduce((sum, item) => sum + item.damaged, 0);
  const totalValue = inventory.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Total Items
              </h4>
              <p className="text-3xl font-bold text-primary">{totalItems}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Low Stock Alerts
              </h4>
              <p className="text-3xl font-bold text-red-500">{lowStockItems}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Total Damaged
              </h4>
              <p className="text-3xl font-bold text-orange-500">{totalDamaged}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Total Value
              </h4>
              <p className="text-3xl font-bold text-green-500">₹{totalValue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="rounded-[10px] border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
          <h3 className="mb-4 text-xl font-semibold text-red-800 dark:text-red-200">
            ⚠️ Active Alerts ({alerts.length})
          </h3>
          <div className="space-y-2">
            {alerts.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg bg-white p-3 shadow-sm dark:bg-gray-800">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {item.quantity <= item.minStock ? `Low stock: ${item.quantity}/${item.minStock}` : `Damaged: ${item.damaged}`}
                  </p>
                </div>
                <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-800 dark:bg-red-800 dark:text-red-200">
                  Alert
                </span>
              </div>
            ))}
            {alerts.length > 5 && (
              <p className="text-sm text-gray-600 dark:text-gray-300">
                And {alerts.length - 5} more alerts...
              </p>
            )}
          </div>
        </div>
      )}

      <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
        <h3 className="mb-4 text-xl font-semibold text-dark dark:text-white">
          Recent Inventory Items
        </h3>
        {inventory.length === 0 ? (
          <p className="text-gray-500">No inventory items yet. Add your first item from the Inventory Management page.</p>
        ) : (
          <div className="space-y-3">
            {inventory.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    SKU: {item.sku} | Qty: {item.quantity} | ₹{item.price}
                  </p>
                </div>
                <div className={`rounded-full px-2 py-1 text-xs font-medium ${
                  item.status === 'active' ? 'bg-green-100 text-green-800' :
                  item.status === 'low_stock' ? 'bg-red-100 text-red-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {item.status === 'low_stock' ? 'Low Stock' : item.status}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}