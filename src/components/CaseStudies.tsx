import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const CaseStudies = () => {
  const projects = [
    {
      title: "FinTech Pro",
      category: "Software Development",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/05a6cb2a-4f3b-48cd-886b-3a22db6bb942/digital-product-design-339b6f5b-1777462040849.webp",
      tags: ["React", "Node.js", "AWS"]
    },
    {
      title: "Global Reach SEO",
      category: "Digital Marketing",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/05a6cb2a-4f3b-48cd-886b-3a22db6bb942/marketing-office-edaf4976-1777462040695.webp",
      tags: ["SEO", "Content", "Analytics"]
    },
    {
      title: "HealthConnect App",
      category: "Mobile Solutions",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/05a6cb2a-4f3b-48cd-886b-3a22db6bb942/team-collaboration-4c5ec8ca-1777462040505.webp",
      tags: ["Flutter", "Firebase", "Design"]
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold mb-4">Selected Works</h2>
            <p className="text-muted-foreground">
              A glimpse into the digital foundations we've built for industry leaders and disruptive startups.
            </p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:underline">
            View All Projects <ExternalLink size={18} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <div className="text-white">
                      <p className="text-xs font-bold uppercase tracking-widest mb-1">{project.category}</p>
                      <h3 className="text-xl font-bold">{project.title}</h3>
                   </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="font-normal">{tag}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;