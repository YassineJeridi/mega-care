import { AppLayout } from "@/components/layout/AppLayout";
import { AuthGuard } from "@/components/AuthGuard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppointments } from "@/hooks/use-appointments";
import { useMedicalRecord } from "@/hooks/use-medical-records";
import { useOrders } from "@/hooks/use-orders";
import { format } from "date-fns";
import { Calendar, FileText, Package, Video, AlertCircle } from "lucide-react";

export default function PatientDashboard() {
  const { data: appointments } = useAppointments();
  const { data: record } = useMedicalRecord();
  const { data: orders } = useOrders();

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <AuthGuard allowedRoles={['patient']}>
      <AppLayout>
        <div className="mb-8">
          <h1 className="text-3xl font-bold">My Health Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage your appointments, records, and orders.</p>
        </div>

        <Tabs defaultValue="appointments" className="space-y-8">
          <TabsList className="bg-primary/5 border border-primary/10 p-1 rounded-xl w-full max-w-md grid grid-cols-3 h-auto">
            <TabsTrigger value="appointments" className="rounded-lg py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Appointments</TabsTrigger>
            <TabsTrigger value="record" className="rounded-lg py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Medical Record</TabsTrigger>
            <TabsTrigger value="orders" className="rounded-lg py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Pharmacy Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="appointments" className="space-y-6 animate-in fade-in-50 duration-500">
            {appointments?.length === 0 ? (
              <div className="text-center py-16 bg-muted/30 rounded-3xl border border-dashed">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No appointments yet</h3>
                <p className="text-muted-foreground">Book a consultation with a doctor to get started.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {appointments?.map((apt: any) => (
                  <Card key={apt.id} className="rounded-2xl border-border/50 overflow-hidden">
                    <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-start gap-4">
                        <div className="h-14 w-14 bg-primary/10 rounded-2xl flex flex-col items-center justify-center text-primary">
                          <span className="font-bold text-lg leading-none">{format(new Date(apt.scheduledAt), 'dd')}</span>
                          <span className="text-xs uppercase font-medium">{format(new Date(apt.scheduledAt), 'MMM')}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">Consultation</h4>
                          <p className="text-muted-foreground flex items-center gap-2 mt-1">
                            <Video className="h-4 w-4" /> Video Call
                          </p>
                          <p className="text-sm mt-2"><span className="font-medium text-foreground">Reason:</span> {apt.reason}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col md:items-end gap-3 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6">
                        <Badge className={`${getStatusColor(apt.status)} rounded-full px-3 py-1 font-semibold uppercase text-xs tracking-wider border`}>
                          {apt.status}
                        </Badge>
                        <p className="text-sm font-medium">{format(new Date(apt.scheduledAt), 'h:mm a')}</p>
                        {apt.status === 'confirmed' && apt.meetLink && (
                          <a href={apt.meetLink} target="_blank" rel="noreferrer" className="text-sm font-bold text-primary hover:underline flex items-center gap-1 mt-1">
                            <Video className="h-4 w-4" /> Join Meeting
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="record" className="animate-in fade-in-50 duration-500">
            <Card className="rounded-3xl border-border/50 shadow-lg shadow-black/5 overflow-hidden">
              <div className="h-3 bg-gradient-to-r from-secondary to-primary"></div>
              <CardHeader className="pb-8">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <FileText className="text-primary h-6 w-6" /> Digital Medical Record (DMP)
                </CardTitle>
                <CardDescription>Your centralized health information securely stored.</CardDescription>
              </CardHeader>
              <CardContent>
                {!record ? (
                  <div className="flex items-center gap-3 text-amber-600 bg-amber-50 p-4 rounded-xl border border-amber-200">
                    <AlertCircle className="h-5 w-5" />
                    <p>No medical record found. Please update your information during your next consultation.</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Blood Type</h4>
                        <p className="text-xl font-bold bg-muted w-fit px-4 py-2 rounded-xl">{record.bloodType || 'Unknown'}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Allergies</h4>
                        <div className="bg-muted/50 p-4 rounded-xl border border-border/50 min-h-24">
                          {record.allergies || 'No known allergies.'}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Chronic Conditions</h4>
                        <div className="bg-muted/50 p-4 rounded-xl border border-border/50 min-h-24">
                          {record.chronicConditions || 'None reported.'}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Current Medications</h4>
                        <div className="bg-muted/50 p-4 rounded-xl border border-border/50 min-h-24">
                          {record.medications || 'None reported.'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="animate-in fade-in-50 duration-500">
            {orders?.length === 0 ? (
              <div className="text-center py-16 bg-muted/30 rounded-3xl border border-dashed">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No pharmacy orders yet</h3>
                <p className="text-muted-foreground">Visit our e-pharmacy to get your medications delivered.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {orders?.map((order: any) => (
                  <Card key={order.id} className="rounded-2xl overflow-hidden border-border/50">
                    <CardContent className="p-6 flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                          <Package className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">Order #{order.id}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {order.items.length} items • {order.totalAmount} TND
                          </p>
                          <p className="text-sm mt-2 line-clamp-1"><span className="font-medium text-foreground">Delivery:</span> {order.deliveryAddress}</p>
                        </div>
                      </div>
                      <div className="flex items-center md:items-end justify-between md:flex-col border-t md:border-t-0 pt-4 md:pt-0">
                        <Badge variant="outline" className="rounded-full px-3 py-1 font-semibold uppercase text-xs tracking-wider bg-muted">
                          Status: {order.status}
                        </Badge>
                        <Button variant="link" className="text-primary px-0 h-auto">View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </AppLayout>
    </AuthGuard>
  );
}
