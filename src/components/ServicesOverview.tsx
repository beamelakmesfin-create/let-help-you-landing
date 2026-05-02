import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Code2, LineChart, Globe, Zap, Cpu, Search } from "lucide-react";

const ServicesOverview = () => {
  const services = [
    {
      title: "Software Engineering",
      description: "Custom web and mobile applications built with cutting-edge technologies and scalable architecture.",
      icon: <Code2 className="w-10 h-10 text-primary" />,
      features: ["Full-stack Web Dev", "Mobile Apps", "Cloud Solutions"],
      delay: 0.1
    },
    {
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that accelerate growth and maximize your digital footprint.",
      icon: <LineChart className="w-10 h-10 text-primary" />,
      features: ["SEO Optimization", "PPC Management", "Content Strategy"],
      delay: 0.2
    },
    {
      title: "Product Design",
      description: "User-centric UI/UX design that focuses on conversion, engagement, and aesthetic excellence.",
      icon: <Globe className="w-10 h-10 text-primary" />,
      features: ["UX Research", "UI Prototyping", "Design Systems"],
      delay: 0.3
    }
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Core Expertise</h2>
          <p className="text-muted-foreground text-lg">
            We don't just provide services; we construct integrated digital solutions 
            that combine technical precision with creative marketing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: service.delay }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-shadow bg-slate-50 dark:bg-slate-900 group">
                <CardHeader>
                  <div className="mb-4 bg-white dark:bg-black w-16 h-16 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-medium">
                        <Zap size={14} className="text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;