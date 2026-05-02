import { motion } from "framer-motion";
import { Search, TrendingUp, Share2, Mail, BarChart3, Target } from "lucide-react";

const MarketingServices = () => {
  const marketingPillars = [
    {
      title: "Search Engine Optimization",
      icon: <Search className="w-8 h-8" />,
      desc: "Dominate search results and drive organic traffic that converts.",
      color: "bg-blue-500"
    },
    {
      title: "Performance Marketing",
      icon: <Target className="w-8 h-8" />,
      desc: "High-ROI PPC campaigns across Google, Meta, and LinkedIn.",
      color: "bg-indigo-500"
    },
    {
      title: "Content & Social",
      icon: <Share2 className="w-8 h-8" />,
      desc: "Building brand authority through storytelling and social engagement.",
      color: "bg-cyan-500"
    },
    {
      title: "Analytics & Insights",
      icon: <BarChart3 className="w-8 h-8" />,
      desc: "Turning complex data into actionable growth strategies.",
      color: "bg-violet-500"
    }
  ];

  return (
    <section id="marketing" className="py-24 bg-white dark:bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/05a6cb2a-4f3b-48cd-886b-3a22db6bb942/marketing-office-edaf4976-1777462040695.webp" 
                alt="Marketing Office"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-bold mb-6">
              Marketing That <span className="text-primary">Performs</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              In a digital world, visibility is everything. We combine technical SEO 
              with creative strategy to ensure your brand doesn't just exist online—it leads.
            </p>

            <div className="space-y-6">
              {marketingPillars.map((pillar, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 p-4 rounded-xl border border-border hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  <div className={`shrink-0 w-12 h-12 rounded-lg ${pillar.color} text-white flex items-center justify-center`}>
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{pillar.title}</h4>
                    <p className="text-muted-foreground text-sm">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingServices;