import { AppLayout } from "@/components/layout/AppLayout";
import { AuthGuard } from "@/components/AuthGuard";
import { useOrders, useUpdateOrderStatus } from "@/hooks/use-orders";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, CheckCircle, Truck, Database, FileText } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PharmacistDashboard() {
  const { data: orders, isLoading } = useOrders();
  const { mutate: updateStatus, isPending } = useUpdateOrderStatus();

  const handleStatusChange = (id: number, status: string) => {
    updateStatus({ id, status });
  };

  return (
    <AuthGuard allowedRoles={['pharmacist']}>
      <AppLayout>
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pharmacy Management</h1>
            <p className="text-muted-foreground mt-2">Manage incoming orders and inventory.</p>
          </div>
          <Button className="rounded-xl font-semibold gap-2 shadow-lg shadow-primary/20">
            <Database className="h-4 w-4" /> Manage Inventory
          </Button>
        </div>

        <div className="grid gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Package className="text-primary" /> Active Orders
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {orders?.map((order: any) => (
              <Card key={order.id} className="rounded-2xl border-border/50 hover:shadow-md transition-shadow flex flex-col">
                <CardHeader className="bg-muted/30 pb-4 border-b">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">Patient ID: {order.patientId}</p>
                    </div>
                    <Badge variant="outline" className="bg-white capitalize font-bold text-xs tracking-wider py-1">{order.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="space-y-3 mb-6">
                      {order.items.map((item: any, i: number) => (
                        <div key={i} className="flex justify-between text-sm items-center border-b pb-2 last:border-0 last:pb-0">
                          <span className="font-medium">{item.quantity}x {item.name}</span>
                          <span className="text-muted-foreground">{item.price * item.quantity} TND</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 mb-6">
                      <p className="text-sm font-medium text-primary mb-1">Delivery Address:</p>
                      <p className="text-sm">{order.deliveryAddress}</p>
                    </div>
                    
                    {order.prescriptionUrl && (
                      <Button variant="outline" className="w-full rounded-xl gap-2 border-amber-200 text-amber-700 bg-amber-50 hover:bg-amber-100 hover:text-amber-800 mb-6">
                        <FileText className="h-4 w-4" /> View Prescription
                      </Button>
                    )}
                  </div>
                  
                  <div className="pt-6 border-t flex items-center justify-between mt-auto">
                    <div className="font-black text-xl">{order.totalAmount} <span className="text-sm text-muted-foreground font-medium">TND</span></div>
                    
                    <Select value={order.status} onValueChange={(val) => handleStatusChange(order.id, val)} disabled={isPending}>
                      <SelectTrigger className="w-[160px] rounded-xl h-10 border-2">
                        <SelectValue placeholder="Update Status" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="preparing">Preparing</SelectItem>
                        <SelectItem value="ready">Ready for Pickup</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
