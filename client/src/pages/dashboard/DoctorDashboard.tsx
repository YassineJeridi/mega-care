import { AppLayout } from "@/components/layout/AppLayout";
import { AuthGuard } from "@/components/AuthGuard";
import { useAppointments, useUpdateAppointmentStatus } from "@/hooks/use-appointments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Video, CheckCircle, XCircle, Calendar, Clock, Loader2 } from "lucide-react";

export default function DoctorDashboard() {
  const { data: appointments, isLoading } = useAppointments();
  const { mutate: updateStatus, isPending } = useUpdateAppointmentStatus();

  return (
    <AuthGuard allowedRoles={['doctor']}>
      <AppLayout>
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Doctor Workspace</h1>
            <p className="text-muted-foreground mt-2">Manage your consultations and schedule.</p>
          </div>
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary bg-primary/5 hover:bg-primary/10 font-semibold gap-2">
            <Calendar className="h-4 w-4" /> Manage Schedule
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Clock className="text-primary" /> Upcoming Appointments
            </h2>
            
            {isLoading ? (
              <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-muted-foreground" /></div>
            ) : appointments?.length === 0 ? (
              <Card className="rounded-3xl border-dashed bg-muted/30">
                <CardContent className="flex flex-col items-center justify-center p-12 text-muted-foreground">
                  <Calendar className="h-12 w-12 mb-4 opacity-50" />
                  <p>You have no scheduled appointments.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {appointments?.map((apt: any) => (
                  <Card key={apt.id} className="rounded-2xl border-border/50 hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="flex gap-4">
                          <div className="h-14 w-14 bg-primary/10 rounded-2xl flex flex-col items-center justify-center text-primary shrink-0">
                            <span className="font-bold text-lg leading-none">{format(new Date(apt.scheduledAt), 'dd')}</span>
                            <span className="text-xs uppercase font-medium">{format(new Date(apt.scheduledAt), 'MMM')}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="font-bold text-lg">Patient #{apt.patientId}</h3>
                              <Badge variant="outline" className="bg-muted text-xs uppercase">{apt.status}</Badge>
                            </div>
                            <p className="text-muted-foreground text-sm font-medium">{format(new Date(apt.scheduledAt), 'h:mm a')} • Video Consultation</p>
                            <p className="text-sm mt-3 bg-muted p-3 rounded-xl border border-border/50"><span className="font-semibold">Reason:</span> {apt.reason}</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 justify-center shrink-0">
                          {apt.status === 'pending' && (
                            <>
                              <Button 
                                size="sm" 
                                className="rounded-xl w-full bg-green-600 hover:bg-green-700 gap-2"
                                onClick={() => updateStatus({ id: apt.id, status: 'confirmed' })}
                                disabled={isPending}
                              >
                                <CheckCircle className="h-4 w-4" /> Confirm
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="rounded-xl w-full border-red-200 text-red-600 hover:bg-red-50 gap-2"
                                onClick={() => updateStatus({ id: apt.id, status: 'cancelled' })}
                                disabled={isPending}
                              >
                                <XCircle className="h-4 w-4" /> Cancel
                              </Button>
                            </>
                          )}
                          {apt.status === 'confirmed' && (
                            <Button 
                              size="sm" 
                              className="rounded-xl w-full gap-2 shadow-md"
                              onClick={() => updateStatus({ id: apt.id, status: 'completed' })}
                              disabled={isPending}
                            >
                              <Video className="h-4 w-4" /> Start Meeting
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
          
          <div className="space-y-6">
            <Card className="rounded-3xl border-border/50 shadow-lg shadow-black/5 overflow-hidden">
              <div className="h-2 bg-secondary"></div>
              <CardHeader>
                <CardTitle>Earnings Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">This Month</p>
                  <p className="text-4xl font-black text-foreground">1,250 <span className="text-xl text-muted-foreground">TND</span></p>
                </div>
                <div className="h-px bg-border"></div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Completed Consultations</p>
                  <p className="text-2xl font-bold text-foreground mt-1">24</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
