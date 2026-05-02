import { motion } from "framer-motion";
import { Terminal, Database, Smartphone, Cloud, Layers, ShieldCheck } from "lucide-react";

const SoftwareDevelopment = () => {
  const capabilities = [
    { name: "Backend Architecture", icon: <Database />, desc: "High-performance Node.js, Python, and Go systems." },
    { name: "Frontend Mastery", icon: <Layers />, desc: "React, Next.js, and Vue interfaces with flawless UX." },
    { name: "Mobile Solutions", icon: <Smartphone />, desc: "Native-quality React Native and Flutter applications." },
    { name: "Cloud Infrastructure", icon: <Cloud />, desc: "AWS, Azure, and GCP scalable deployments." },
    { name: "API Development", icon: <Terminal />, desc: "RESTful and GraphQL integrations for modern apps." },
    { name: "DevOps & Security", icon: <ShieldCheck />, desc: "CI/CD pipelines and rigorous security standards." },
  ];

  return (
    <section id="software" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/05a6cb2a-4f3b-48cd-886b-3a22db6bb942/software-dev-abstract-158cfc43-1777462041281.webp" 
          alt="Abstract code"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Precision-Engineered <span className="text-primary">Software</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              We build scalable, secure, and user-centric software that solves complex business 
              challenges. Our development process is rooted in agile methodologies and clean code principles.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {capabilities.map((cap, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="text-primary mt-1">{cap.icon}</div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">{cap.name}</h4>
                    <p className="text-slate-500 text-xs">{cap.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-slate-800/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-3xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="font-mono text-sm space-y-2">
                <p className="text-blue-400">const digitalConstruct = async () =&gt; &#123;</p>
                <p className="pl-4 text-white">const solution = await analyzeProblem(clientNeeds);</p>
                <p className="pl-4 text-white">const architecture = designSystem(solution);</p>
                <p className="pl-4 text-green-400">// Constructing excellence...</p>
                <p className="pl-4 text-white">return await deployScalableApp(architecture);</p>
                <p className="text-blue-400">&#125;;</p>
              </div>
            </div>
            
            {/* Visual Decoration */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoftwareDevelopment;