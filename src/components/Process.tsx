import { motion } from "framer-motion";
import { ClipboardList, Layout, Terminal, Rocket } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: <ClipboardList className="w-6 h-6" />,
      title: "Blueprint",
      desc: "Discovery and strategy where we define goals and technical requirements."
    },
    {
      icon: <Layout className="w-6 h-6" />,
      title: "Foundation",
      desc: "UI/UX design and architectural planning for scalable performance."
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "Construct",
      desc: "Agile development and marketing channel setup with iterative testing."
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Scale",
      desc: "Launch, monitoring, and ongoing optimization for continuous growth."
    }
  ];

  return (
    <section id="process" className="py-24 bg-white dark:bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The Constructive Method</h2>
          <p className="text-muted-foreground">How we turn vision into digital reality.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 hidden lg:block -translate-y-1/2 z-0" />
          
          <div className="grid lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm max-w-[200px]">{step.desc}</p>
                <div className="mt-4 text-primary font-black opacity-20 text-4xl">0{i+1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;