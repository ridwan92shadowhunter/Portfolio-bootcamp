"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle, XCircle, X, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import { contactInfo } from "@/constants/contact";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name too short" }),
  email: z.string().email({ message: "Invalid email" }),
  message: z.string().min(10, { message: "Message too short" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactSection() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      
      await new Promise((resolve) => setTimeout(resolve, 1200));
      console.log("Message sent:", data);

      setShowSuccess(true);
      form.reset();
    } catch (error) {
      setShowError(true);
    }
  };

  return (
    <>
      {/* ==================== CONTACT SECTION ==================== */}
      <section className="custom-container relative bg-black text-white py-32 px-6 md:px-12 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/50 to-cyan-900/80" />

        <div className="relative max-w-full mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* LEFT: FORM */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <h2 className="display-2xl-bold text-white">
                Let&apos;s <span className="text-primary-300">Build Something</span>Great
              </h2>
              <p className="text-md-medium text-neutral-400 mb-12 max-w-full">
                Got an idea, a project, or just want to connect? I&apos;m always open to new conversations.
              </p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your name"
                            className="bg-gray-900/60 border-gray-700 text-white placeholder:text-gray-500 focus:border-cyan-500 transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-gray-900/60 border-gray-700 text-white placeholder:text-gray-500 focus:border-cyan-500"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter your message"
                            rows={6}
                            className="bg-gray-900/60 border-gray-700 text-white placeholder:text-gray-500 focus:border-cyan-500 resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full bg-white text-black hover:bg-gray-100 font-bold text-lg py-8 rounded-xl flex items-center justify-center gap-3 group shadow-lg"
                  >
                    {form.formState.isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Mail className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>

            {/* RIGHT: CONTACT INFO */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="space-y-16"
            >
              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <MapPin className="w-7 h-7 text-primary-300" />
                  Address
                </h3>
                <p className="text-gray-300 text-lg">{contactInfo.address}</p>
                <div className="h-px bg-gray-800 mt-6" />
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <Phone className="w-7 h-7 text-primary-300" />
                  Contact
                </h3>
                <a
                  href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, "")}`}
                  className="text-gray-300 text-lg hover:text-cyan-400 transition-colors block"
                >
                  {contactInfo.phone}
                </a>
                <div className="h-px bg-gray-800 mt-6" />
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">Social Media</h3>
                <div className="flex gap-6">
                  {contactInfo.social.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-gray-900/50 border border-gray-700 flex items-center justify-center text-2xl hover:border-cyan-500 hover:bg-cyan-500/10 transition-all group"
                    >
                      <span className="group-hover:scale-125 transition-transform">
                        {social.icon}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.8 }}
                className="display-3xl-bold text-white pt-36"
              >
                GET IN TOUCH
              </motion.h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== SUCCESS POPUP ==================== */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={() => setShowSuccess(false)}
          >
            <motion.div
              initial={{ scale: 0.7, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: -100 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative bg-gradient-to-br from-primary-300/70 via-black to-black rounded-3xl p-12 max-w-full w-fit shadow-2xl shadow-cyan-500/60"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setShowSuccess(false)} className="absolute top-6 right-6 text-white/70 hover:text-white">
                <X className="w-8 h-8" />
              </button>

              <div className="text-center text-white">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-28 h-28 mx-auto rounded-full bg-primary-300 backdrop-blur-md flex items-center justify-center mb-8"
                >
                  <CheckCircle className="w-20 h-20" />
                </motion.div>

                <h3 className="display-xl-bold mb-4">Thanks for Reaching Out!</h3>
                <p className="text-md text-neutral-400 mb-10">
                  I&apos;ve received your message and will get back to you shortly.
                </p>

                <Button
                  onClick={() => setShowSuccess(false)}
                  className="bg-primary-300 text-white hover:bg-primary-200 font-bold px-12 py-7 rounded-full text-lg"
                >
                  Back to Home
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== ERROR POPUP ==================== */}
      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={() => setShowError(false)}
          >
            <motion.div
              initial={{ scale: 0.7, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.7, rotate: 15 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative bg-gradient-to-br from-red-600 to-pink-700 rounded-3xl p-12 max-w-full w-fit shadow-2xl shadow-red-500/60"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setShowError(false)} className="absolute top-6 right-6 text-white/70 hover:text-white">
                <X className="w-8 h-8" />
              </button>

              <div className="text-center text-white">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2 }}
                  className="w-28 h-28 mx-auto rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-8"
                >
                  <XCircle className="w-20 h-20" />
                </motion.div>

                <h3 className="text-4xl font-bold mb-4">Message Not Sent</h3>
                <p className="text-white/90 text-lg mb-10">
                  Something broke along the way. Let&apos;s try resending it.
                </p>

                <Button
                  onClick={() => setShowError(false)}
                  className="bg-white text-red-600 hover:bg-gray-100 font-bold px-12 py-7 rounded-full text-lg"
                >
                  Try Again
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}