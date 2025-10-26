import { motion } from "framer-motion";
import { Upload, Eye, CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload/Record",
    description: "Capture patient data or record encounters",
  },
  {
    icon: Eye,
    title: "Review",
    description: "AI drafts notes for your review",
  },
  {
    icon: CheckCircle2,
    title: "Finalize to EHR",
    description: "Send to your system with one click",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
          <p className="text-muted-foreground">Simple, fast, and seamless workflow</p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="flex flex-col items-center text-center flex-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                <step.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute translate-x-48 w-6 h-6 text-muted-foreground/40" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
