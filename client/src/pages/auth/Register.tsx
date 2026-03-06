import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authRegisterSchema } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { HeartPulse, Loader2, User, Stethoscope, Store } from "lucide-react";
import { motion } from "framer-motion";

export default function Register() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="mx-auto w-full max-w-md space-y-6 p-6 sm:p-8 bg-card rounded-2xl border shadow-lg">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Join MegaCare</h1>
          <p className="text-sm text-muted-foreground">
            Sign in or create an account to access your healthcare portal.
          </p>
        </div>
        
        <div className="space-y-4">
          <Button 
            className="w-full h-11 text-base font-semibold transition-all shadow-sm hover:shadow-md" 
            onClick={() => window.location.href = '/api/login'}
          >
            Log In / Sign Up
          </Button>
        </div>
      </div>
    </div>
  );
}
