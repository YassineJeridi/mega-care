import { AppLayout } from "@/components/layout/AppLayout";
import { useMedications } from "@/hooks/use-medications";
import { useOrders } from "@/hooks/use-orders";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Plus, Minus, FileText, Loader2, Pill } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useCreateOrder } from "@/hooks/use-orders";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function PharmacyCatalog() {
  const { data: medications, isLoading } = useMedications();
  const { items, addItem, removeItem, total, clearCart } = useCart();
  const { mutate: createOrder, isPending: isOrdering } = useCreateOrder();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handleCheckout = () => {
    if (!user) {
      toast({ title: "Login required", description: "Please login to place an order.", variant: "destructive" });
      return;
    }
    
    const needsPrescription = items.some(item => item.requiresPrescription);
    
    createOrder({
      patientId: user.id,
      pharmacyId: items[0]?.pharmacyId || 1, // simplified logic
      items: items.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price })),
      totalAmount: total(),
      deliveryAddress: "123 Main St, Tunis", // hardcoded for demo
      status: "pending",
      prescriptionUrl: needsPrescription ? "uploaded_doc_url_placeholder" : null
    }, {
      onSuccess: () => {
        clearCart();
        setIsOpen(false);
      }
    });
  };

  return (
    <AppLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">E-Pharmacy</h1>
          <p className="text-muted-foreground mt-2">Order medications directly to your home.</p>
        </div>
        
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button size="lg" className="rounded-full shadow-lg gap-2 px-6">
              <ShoppingCart className="h-5 w-5" />
              <span className="font-bold">{items.length} items</span>
              <span className="bg-primary-foreground/20 px-2 py-0.5 rounded-full text-sm">{total()} TND</span>
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md flex flex-col rounded-l-2xl">
            <SheetHeader>
              <SheetTitle className="text-2xl font-bold flex items-center gap-2">
                <ShoppingCart className="h-6 w-6 text-primary" /> Your Cart
              </SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto py-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
                  <ShoppingCart className="h-16 w-16 opacity-20" />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="h-16 w-16 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Pill className="h-8 w-8 text-primary/50" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-sm text-primary font-medium">{item.price} TND</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg">{item.quantity}x</span>
                      <Button variant="outline" size="icon" className="h-8 w-8 rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20" onClick={() => removeItem(item.id)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {items.length > 0 && (
              <div className="pt-6 border-t space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{total()} TND</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery</span>
                    <span>7 TND</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-xl pt-2">
                    <span>Total</span>
                    <span className="text-primary">{total() + 7} TND</span>
                  </div>
                </div>
                
                {items.some(i => i.requiresPrescription) && (
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3 text-amber-800">
                    <FileText className="h-5 w-5 shrink-0" />
                    <p className="text-sm">One or more items require a prescription. You will need to upload it during checkout.</p>
                  </div>
                )}
                
                <Button 
                  className="w-full h-12 text-lg font-bold rounded-xl shadow-lg"
                  onClick={handleCheckout}
                  disabled={isOrdering}
                >
                  {isOrdering ? <Loader2 className="animate-spin h-5 w-5" /> : "Place Order"}
                </Button>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><Loader2 className="h-10 w-10 animate-spin text-primary/50" /></div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {medications?.map((med: any) => (
            <Card key={med.id} className="overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300 rounded-2xl group flex flex-col">
              <div className="aspect-square bg-muted p-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent z-0"></div>
                {med.requiresPrescription && (
                  <Badge variant="destructive" className="absolute top-4 left-4 z-10 shadow-sm">Prescription Rx</Badge>
                )}
                <Badge className="absolute top-4 right-4 z-10 bg-white text-foreground hover:bg-white border-white/50">{med.category}</Badge>
                <Pill className="h-24 w-24 text-primary/20 group-hover:scale-110 transition-transform duration-500 z-10" />
              </div>
              <CardContent className="p-5 flex-1">
                <h3 className="font-bold text-lg mb-1 line-clamp-1">{med.name}</h3>
                <p className="text-2xl font-black text-primary">{med.price} <span className="text-sm text-muted-foreground font-normal">TND</span></p>
                {med.stock < 10 && (
                  <p className="text-xs text-destructive font-medium mt-2">Only {med.stock} left in stock</p>
                )}
              </CardContent>
              <CardFooter className="p-5 pt-0 mt-auto">
                <Button 
                  onClick={() => addItem(med)} 
                  className="w-full rounded-xl gap-2 font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/90"
                >
                  <Plus className="h-4 w-4" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
