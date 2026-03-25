import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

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
    <section id="contact" className="py-24 px-6 md:px-12 bg-white relative border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-5/12"
        >
          <div className="border-t border-border pt-8 mb-12">
            <p className="font-mono text-sm text-black uppercase tracking-widest">
              // Contact
            </p>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold text-black mb-8">
            Let's work together.
          </h2>
          <p className="text-lg text-muted-foreground font-sans mb-12">
            I'm currently available for new projects. Let's discuss how we can build something great together.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Email</h4>
              <a href="mailto:hello@alexdesign.com" className="text-xl font-medium text-black hover:text-primary transition-colors">
                hello@alexdesign.com
              </a>
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Location</h4>
              <p className="text-xl font-medium text-black">New York, NY</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-7/12"
        >
          <div className="bg-[#f9f9f9] p-8 md:p-12">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-mono tracking-widest text-black">Name</label>
                  <input 
                    {...register("name")}
                    className="w-full bg-transparent border-b border-black pb-4 text-black focus:outline-none focus:border-primary transition-colors rounded-none placeholder:text-muted-foreground"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs uppercase font-mono tracking-widest text-black">Email</label>
                  <input 
                    {...register("email")}
                    className="w-full bg-transparent border-b border-black pb-4 text-black focus:outline-none focus:border-primary transition-colors rounded-none placeholder:text-muted-foreground"
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-mono tracking-widest text-black">Subject</label>
                <select 
                  {...register("subject")}
                  className="w-full bg-transparent border-b border-black pb-4 text-black focus:outline-none focus:border-primary transition-colors rounded-none appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select a subject</option>
                  <option value="website">Website Design</option>
                  <option value="branding">Branding</option>
                  <option value="app">Application Design</option>
                  <option value="other">Other</option>
                </select>
                {errors.subject && <span className="text-red-500 text-xs">{errors.subject.message}</span>}
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-mono tracking-widest text-black">Message</label>
                <textarea 
                  {...register("message")}
                  rows={4}
                  className="w-full bg-transparent border-b border-black pb-4 text-black focus:outline-none focus:border-primary transition-colors resize-none rounded-none placeholder:text-muted-foreground"
                  placeholder="Tell me about your project..."
                />
                {errors.message && <span className="text-red-500 text-xs">{errors.message.message}</span>}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-5 bg-black text-white font-mono font-bold tracking-widest uppercase flex items-center justify-center hover:bg-primary transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
