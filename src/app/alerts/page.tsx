import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import AlertsClientWrapper from "@/components/Alerts/AlertsClientWrapper";
import fs from "fs";
import path from "path";

export default async function AlertsPage() {
  // Read inventory JSON on server and derive initial alerts to avoid extra client fetch on navigation
  const dataPath = path.join(process.cwd(), 'data', 'inventory.json');
  let inventory = [];

  try {
    const raw = fs.readFileSync(dataPath, 'utf8');
    inventory = JSON.parse(raw);
  } catch (err) {
    inventory = [];
  }

  const initialAlerts = inventory.filter((item: any) => item.quantity <= item.minStock || item.damaged > 0);

  return (
    <>
      <Breadcrumb pageName="Inventory Alerts" />
      <div className="space-y-10">
        <AlertsClientWrapper initialAlerts={initialAlerts} />
      </div>
    </>
  );
}