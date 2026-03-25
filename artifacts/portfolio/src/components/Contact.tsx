import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Instagram, Twitter, Youtube, PaintBucket } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Form Submitted:", data);
    
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    
    reset();
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-card relative overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-5/12"
        >
          <h2 className="text-5xl md:text-7xl font-display mb-6">
            LET'S <br/><span className="italic text-muted-foreground">CREATE</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light mb-12">
            Open for collaborations, commissions, and creative inquiries. Drop a message and let's build something exceptional.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-sans tracking-widest uppercase text-white/50 mb-2">Email</h4>
              <a href="mailto:hello@kaelen.studio" className="text-xl text-white hover:text-primary transition-colors">hello@kaelen.studio</a>
            </div>
            <div>
              <h4 className="text-sm font-sans tracking-widest uppercase text-white/50 mb-2">Location</h4>
              <p className="text-xl text-white">Los Angeles, CA / Worldwide</p>
            </div>
            
            <div className="pt-8 flex gap-6">
              {[Instagram, Twitter, Youtube, PaintBucket].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-7/12 bg-background p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50">Name</label>
                <input 
                  {...register("name")}
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors rounded-none"
                  placeholder="John Doe"
                />
                {errors.name && <span className="text-red-400 text-xs">{errors.name.message}</span>}
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50">Email</label>
                <input 
                  {...register("email")}
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors rounded-none"
                  placeholder="john@example.com"
                />
                {errors.email && <span className="text-red-400 text-xs">{errors.email.message}</span>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Subject</label>
              <select 
                {...register("subject")}
                className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors rounded-none appearance-none"
              >
                <option value="" disabled className="bg-card">Select a subject</option>
                <option value="collaboration" className="bg-card">Collaboration</option>
                <option value="commission" className="bg-card">Commission</option>
                <option value="general" className="bg-card">General Inquiry</option>
              </select>
              {errors.subject && <span className="text-red-400 text-xs">{errors.subject.message}</span>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Message</label>
              <textarea 
                {...register("message")}
                rows={4}
                className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors resize-none rounded-none"
                placeholder="Tell me about your project..."
              />
              {errors.message && <span className="text-red-400 text-xs">{errors.message.message}</span>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-5 bg-white text-black font-sans font-bold tracking-widest uppercase flex items-center justify-center gap-4 hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {!isSubmitting && <ArrowRight size={20} />}
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
