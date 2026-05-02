import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Check } from "lucide-react";
import { profile } from "../data/mock";
import { useToast } from "../hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields before sending.",
      });
      return;
    }
    // Save locally for mock
    const stored = JSON.parse(localStorage.getItem("contact_messages") || "[]");
    stored.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem("contact_messages", JSON.stringify(stored));
    setSent(true);
    toast({
      title: "Message sent",
      description: "Thanks! I'll get back to you within 24 hours.",
    });
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section id="contact" className="px-6 lg:px-8 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="h-px w-8 bg-[#FF2E2E]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#9CA3AF]">
            Contact
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#EAEAEA] leading-tight">
              Let&apos;s build something{" "}
              <span className="text-[#FF2E2E]">great</span>.
            </h2>
            <p className="mt-6 text-[#9CA3AF] text-base sm:text-lg leading-relaxed max-w-md">
              Have a project in mind, a role to fill, or just want to say hi?
              My inbox is always open.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-[#EAEAEA] hover:text-[#FF2E2E] transition-colors group"
              >
                <span className="h-10 w-10 rounded-lg bg-[#111111] border border-white/5 flex items-center justify-center group-hover:border-[#FF2E2E]/40 transition-colors">
                  <Mail size={16} />
                </span>
                <span className="text-sm">{profile.email}</span>
              </a>
              <div className="flex items-center gap-3 text-[#9CA3AF]">
                <span className="h-10 w-10 rounded-lg bg-[#111111] border border-white/5 flex items-center justify-center">
                  <MapPin size={16} />
                </span>
                <span className="text-sm">{profile.location}</span>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {profile.socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="h-10 w-10 rounded-lg bg-[#111111] border border-white/5 flex items-center justify-center text-[#9CA3AF] hover:text-[#FF2E2E] hover:border-[#FF2E2E]/40 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#111111] border border-white/5 rounded-2xl p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="your name"
            
                  className="w-full bg-[#0B0B0B] border border-white/5 rounded-md px-4 py-3 text-sm text-[#EAEAEA] placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FF2E2E]/60 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your email"
                  className="w-full bg-[#0B0B0B] border border-white/5 rounded-md px-4 py-3 text-sm text-[#EAEAEA] placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FF2E2E]/60 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                    placeholder="your message"
                  className="w-full bg-[#0B0B0B] border border-white/5 rounded-md px-4 py-3 text-sm text-[#EAEAEA] placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FF2E2E]/60 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#FF2E2E] text-white text-sm font-medium hover:bg-[#e62828] transition-colors duration-200"
              >
                {sent ? (
                  <>
                    <Check size={16} /> Sent
                  </>
                ) : (
                  <>
                    Send message
                    <Send
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;