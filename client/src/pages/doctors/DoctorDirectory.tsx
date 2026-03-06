import { AppLayout } from "@/components/layout/AppLayout";
import { useDoctors } from "@/hooks/use-doctors";
import { useCreateAppointment } from "@/hooks/use-appointments";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Star, MapPin, Calendar, Clock, Loader2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { format } from "date-fns";

export default function DoctorDirectory() {
  const { data: doctors, isLoading } = useDoctors();
  const { mutate: bookAppointment, isPending } = useCreateAppointment();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoc, setSelectedDoc] = useState<number | null>(null);
  const [bookingData, setBookingData] = useState({ date: "", time: "", reason: "" });

  const filteredDoctors = doctors?.filter((d: any) => 
    d.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBook = () => {
    if (!selectedDoc || !bookingData.date || !bookingData.time) return;
    const datetime = new Date(`${bookingData.date}T${bookingData.time}:00`).toISOString();
    
    bookAppointment({
      doctorId: selectedDoc,
      scheduledAt: datetime,
      reason: bookingData.reason || "General Consultation",
      patientId: 1 // In a real app, backend infers this from session, but schema requires it. We'll pass 1 as placeholder for testing if auth fails.
    });
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        
        <div className="bg-primary/5 rounded-3xl p-8 md:p-12 text-center border border-primary/10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Find the Right Specialist</h1>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Browse our network of verified healthcare professionals and book a video consultation instantly.
          </p>
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by name or specialty..." 
              className="h-14 pl-12 rounded-full border-2 bg-white shadow-sm text-lg focus-visible:ring-primary/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-10 w-10 animate-spin text-primary/50" /></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors?.map((doc: any) => (
              <Card key={doc.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 group rounded-2xl">
                <CardContent className="p-0">
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16 border-2 border-primary/10 shadow-sm">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-xl">
                          {doc.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Dr. {doc.user.name}</h3>
                        <p className="text-primary font-medium">{doc.specialty}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium text-foreground">4.9</span> (120 reviews)
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{doc.location || "Tunis, Tunisia"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Video className="h-4 w-4" />
                        <span>Video Consultations Available</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t flex items-center justify-between">
                      <div className="font-bold text-lg">{doc.consultationFee} TND</div>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="rounded-xl px-6 shadow-md hover:shadow-lg transition-all" onClick={() => setSelectedDoc(doc.id)}>
                            Book Now
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px] rounded-2xl">
                          <DialogHeader>
                            <DialogTitle className="text-2xl">Book Appointment</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-6 py-4">
                            <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl border border-primary/10">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback className="bg-primary/20 text-primary">Dr</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-sm">Dr. {doc.user.name}</p>
                                <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>Date</Label>
                                <Input type="date" onChange={(e) => setBookingData({...bookingData, date: e.target.value})} className="rounded-xl" />
                              </div>
                              <div className="space-y-2">
                                <Label>Time</Label>
                                <Input type="time" onChange={(e) => setBookingData({...bookingData, time: e.target.value})} className="rounded-xl" />
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Reason for consultation</Label>
                              <Textarea 
                                placeholder="Describe your symptoms briefly..." 
                                className="resize-none rounded-xl" 
                                rows={3}
                                onChange={(e) => setBookingData({...bookingData, reason: e.target.value})}
                              />
                            </div>
                            
                            <Button 
                              onClick={handleBook} 
                              disabled={isPending || !bookingData.date || !bookingData.time}
                              className="w-full rounded-xl h-11 text-base font-semibold shadow-lg shadow-primary/20"
                            >
                              {isPending ? <Loader2 className="animate-spin h-5 w-5" /> : `Confirm Booking - ${doc.consultationFee} TND`}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
