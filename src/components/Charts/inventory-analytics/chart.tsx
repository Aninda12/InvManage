"use client";

import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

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

export function InventoryAnalytics() {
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

  if (loading) {
    return <div>Loading analytics...</div>;
  }

  // Prepare data for charts
  const salesVelocityData = inventory.map(item => ({
    x: item.name,
    y: item.salesVelocity
  }));

  const profitMarginData = inventory.map(item => ({
    x: item.name,
    y: item.profitMargin
  }));

  const stockLevelsData = inventory.map(item => ({
    x: item.name,
    y: item.quantity
  }));

  const damagedItemsData = inventory.filter(item => item.damaged > 0).map(item => ({
    x: item.name,
    y: item.damaged
  }));

  const salesVelocityOptions: ApexOptions = {
    colors: ["#5750F1"],
    chart: {
      fontFamily: "Satoshi, sans-serif",
      type: "bar",
      height: 300,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "60%",
        borderRadius: 3,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
    },
    xaxis: {
      categories: salesVelocityData.map(d => d.x),
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      title: {
        text: 'Sales Velocity'
      }
    },
    title: {
      text: 'SKU Sales Velocity',
      align: 'center'
    }
  };

  const profitMarginOptions: ApexOptions = {
    colors: ["#10B981"],
    chart: {
      fontFamily: "Satoshi, sans-serif",
      type: "bar",
      height: 300,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "60%",
        borderRadius: 3,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
    },
    xaxis: {
      categories: profitMarginData.map(d => d.x),
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      title: {
        text: 'Profit Margin (%)'
      }
    },
    title: {
      text: 'SKU Profit Margins',
      align: 'center'
    }
  };

  const stockLevelsOptions: ApexOptions = {
    colors: ["#F59E0B"],
    chart: {
      fontFamily: "Satoshi, sans-serif",
      type: "bar",
      height: 300,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "60%",
        borderRadius: 3,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
    },
    xaxis: {
      categories: stockLevelsData.map(d => d.x),
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      title: {
        text: 'Quantity'
      }
    },
    title: {
      text: 'Current Stock Levels',
      align: 'center'
    }
  };

  const damagedItemsOptions: ApexOptions = {
    colors: ["#EF4444"],
    chart: {
      fontFamily: "Satoshi, sans-serif",
      type: "pie",
      height: 300,
    },
    labels: damagedItemsData.map(d => d.x),
    title: {
      text: 'Damaged Inventory Distribution',
      align: 'center'
    },
    legend: {
      position: 'bottom'
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
          <Chart
            options={salesVelocityOptions}
            series={[{ data: salesVelocityData.map(d => d.y) }]}
            type="bar"
            height={300}
          />
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
          <Chart
            options={profitMarginOptions}
            series={[{ data: profitMarginData.map(d => d.y) }]}
            type="bar"
            height={300}
          />
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
          <Chart
            options={stockLevelsOptions}
            series={[{ data: stockLevelsData.map(d => d.y) }]}
            type="bar"
            height={300}
          />
        </div>

        {damagedItemsData.length > 0 && (
          <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
            <Chart
              options={damagedItemsOptions}
              series={damagedItemsData.map(d => d.y)}
              type="pie"
              height={300}
            />
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Total Items
              </h4>
              <p className="text-2xl font-bold text-primary">{inventory.length}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Low Stock Items
              </h4>
              <p className="text-2xl font-bold text-red-500">
                {inventory.filter(item => item.status === 'low_stock').length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Total Damaged
              </h4>
              <p className="text-2xl font-bold text-orange-500">
                {inventory.reduce((sum, item) => sum + item.damaged, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-stroke bg-white p-6 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-dark dark:text-white">
                Avg Profit Margin
              </h4>
              <p className="text-2xl font-bold text-green-500">
                {(inventory.reduce((sum, item) => sum + item.profitMargin, 0) / inventory.length).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}