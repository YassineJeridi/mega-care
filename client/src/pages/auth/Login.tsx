import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authLoginSchema } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { HeartPulse, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const { login, isLoggingIn } = useAuth();
  
  const form = useForm({
    resolver: zodResolver(authLoginSchema),
    defaultValues: { username: "", password: "" }
  });

  return (
    <AppLayout>
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="w-full max-w-md shadow-2xl border-0 ring-1 ring-border/50 rounded-2xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-primary to-secondary"></div>
            <CardHeader className="space-y-3 pt-8 pb-6 text-center">
              <div className="flex justify-center mb-2">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <HeartPulse className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
              <CardDescription>Enter your credentials to access your account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit((data) => login(data))} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Email or Phone</Label>
                  <Input 
                    id="username" 
                    placeholder="user@example.com" 
                    className="h-11 rounded-xl focus-visible:ring-primary/20"
                    {...form.register("username")} 
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="password">Password</Label>
                    <a href="#" className="text-sm text-primary hover:underline font-medium">Forgot password?</a>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    className="h-11 rounded-xl focus-visible:ring-primary/20"
                    {...form.register("password")} 
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full h-11 rounded-xl font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30" 
                  disabled={isLoggingIn}
                >
                  {isLoggingIn ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Sign in"}
                </Button>
                <div className="text-center text-sm text-muted-foreground mt-6">
                  Don't have an account?{" "}
                  <Link href="/register" className="text-primary font-medium hover:underline">
                    Create one
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  );
}
