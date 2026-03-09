import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderExpressDialog } from "@/components/orders/OrderExpressDialog";
import { OrderWizard } from "@/components/orders/OrderWizard";
import { OrdersTable } from "@/components/orders/OrdersTable";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Órdenes</h1>
          <p className="text-sm text-slate-600">Crea y gestiona reparaciones.</p>
        </div>

        <div className="flex gap-2">
          <OrderExpressDialog />
          <OrderWizard />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listado</CardTitle>
        </CardHeader>
        <CardContent>
          <OrdersTable />
        </CardContent>
      </Card>
    </div>
  );
}