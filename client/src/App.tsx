import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import DoctorDirectory from "@/pages/doctors/DoctorDirectory";
import PharmacyCatalog from "@/pages/pharmacy/PharmacyCatalog";
import PatientDashboard from "@/pages/dashboard/PatientDashboard";
import DoctorDashboard from "@/pages/dashboard/DoctorDashboard";
import PharmacistDashboard from "@/pages/dashboard/PharmacistDashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/doctors" component={DoctorDirectory} />
      <Route path="/pharmacy" component={PharmacyCatalog} />
      
      {/* Protected Dashboards */}
      <Route path="/patient/dashboard" component={PatientDashboard} />
      <Route path="/doctor/dashboard" component={DoctorDashboard} />
      <Route path="/pharmacist/dashboard" component={PharmacistDashboard} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
