import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Megaphone } from "lucide-react";

const Hero = () => {
  const glassClasses = "bg-white/70 dark:bg-black/50 backdrop-blur-md border border-white/20 dark:border-white/10";

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Engineering Growth through Innovation
          </div>
          <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            We <span className="text-primary">Construct</span> Your Digital 
            <span className="block italic font-serif font-light text-foreground/80">Future.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
            A full-service digital agency bridging the gap between innovative 
            software development and performance-driven marketing strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold group">
              Start Building
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold">
              View Portfolio
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
            <div className="flex items-center gap-2">
              <Code size={20} />
              <span className="text-sm font-semibold tracking-wide">SOFTWARE</span>
            </div>
            <div className="flex items-center gap-2">
              <Megaphone size={20} />
              <span className="text-sm font-semibold tracking-wide">MARKETING</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
            <img
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/05a6cb2a-4f3b-48cd-886b-3a22db6bb942/digital-product-design-339b6f5b-1777462040849.webp"
              alt="Digital Construction"
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Floating Stats */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className={`absolute -top-6 -right-6 ${glassClasses} p-6 rounded-xl shadow-xl z-20 hidden md:block`}
          >
            <div className="text-3xl font-bold text-primary">150+</div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Projects Built</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className={`absolute -bottom-10 -left-10 ${glassClasses} p-6 rounded-xl shadow-xl z-20 hidden md:block`}
          >
            <div className="text-3xl font-bold text-green-500">98%</div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Client Success</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;