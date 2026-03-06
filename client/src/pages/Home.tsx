import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Activity, ShieldCheck, Stethoscope, Video } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Video className="h-6 w-6 text-primary" />,
    title: "Video Consultations",
    description: "Connect with certified Tunisian doctors from the comfort of your home."
  },
  {
    icon: <Activity className="h-6 w-6 text-primary" />,
    title: "Digital Records",
    description: "Secure, instant access to your medical history and digital prescriptions."
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: "E-Pharmacy",
    description: "Order medications directly to your door with digital prescription validation."
  },
  {
    icon: <Stethoscope className="h-6 w-6 text-primary" />,
    title: "Top Specialists",
    description: "Browse a directory of verified medical professionals across all specialties."
  }
];

export default function Home() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-16 md:gap-24 pb-16">
        
        {/* Hero Section */}
        <section className="relative pt-12 md:pt-20 lg:pt-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary font-medium w-fit">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                Digital Health Platform for Tunisia
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
                Healthcare that <br/>
                <span className="text-gradient">revolves around you.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Book video consultations, manage your digital medical records, and order prescriptions delivered right to your door with MegaCare.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="rounded-xl px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1" asChild>
                  <Link href="/doctors">Find a Doctor</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl px-8 border-2 hover:bg-secondary/5 transition-all" asChild>
                  <Link href="/pharmacy">Visit Pharmacy</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 aspect-[4/3] lg:aspect-square"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay"></div>
              {/* landing page hero doctor with tablet */}
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" 
                alt="Modern Healthcare" 
                className="object-cover w-full h-full"
              />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Complete Care Continuum</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to manage your health in one secure, unified platform.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-6 rounded-2xl shadow-sm border hover:shadow-md transition-shadow group"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </AppLayout>
  );
}
