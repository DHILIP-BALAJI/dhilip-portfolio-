import { memo, useState, useCallback } from "react";
import { m } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";
import { personalInfo } from "../../data/personal";
import { slideLeft, slideRight, fadeUp, viewportOnce } from "../../utils/motion";

const contactLinks = [
  { icon: FaEnvelope, label: "Email", href: `mailto:${personalInfo.email}`, value: personalInfo.email },
  { icon: FaPhone, label: "Phone", href: `tel:${personalInfo.phone}`, value: personalInfo.phone },
  { icon: FaLinkedin, label: "LinkedIn", href: personalInfo.linkedin, value: "linkedin.com/in/dhilipbalaji3" },
  { icon: FaGithub, label: "GitHub", href: personalInfo.github, value: "github.com/DHILIP-BALAJI" },
];

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Fallback if environment variables are placeholder or not set
    const isConfigured = 
      serviceId && serviceId !== "your_service_id_here" &&
      templateId && templateId !== "your_template_id_here" &&
      publicKey && publicKey !== "your_public_key_here";

    if (!isConfigured) {
      console.warn("EmailJS credentials not configured. Simulating form submission.");
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus({
        type: "success",
        message: "Message simulation successful! (Please configure the .env file with your EmailJS credentials to receive real emails)",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
      return;
    }

    try {
      const templateParams = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      };

      const emailjs = (await import("emailjs-com")).default;
      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus({
        type: "error",
        message: "Something went wrong while sending the message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Contact"
          title="Let's Work Together"
          description="Have a project in mind? I'd love to hear about it. Send me a message!"
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <m.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2"
          >
            <GlassCard className="h-full">
              <h3 className="mb-2 text-xl font-semibold text-white">Get In Touch</h3>
              <p className="mb-8 text-sm leading-relaxed text-slate-400">
                I&apos;m available for freelance work, web development projects, and startup collaborations
              </p>

              <div className="space-y-4">
                {contactLinks.map(({ icon: Icon, label, href, value }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === "Phone" || label === "Email" ? undefined : "_blank"}
                    rel={label === "Phone" || label === "Email" ? undefined : "noopener noreferrer"}
                    className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-[border-color,background-color] duration-300 hover:border-white/15 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 transition-colors group-hover:bg-cyan-500/20">
                      <Icon />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        {label}
                      </p>
                      <p className="text-sm text-slate-300 group-hover:text-white">{value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
                <FaMapMarkerAlt className="text-cyan-400" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
            </GlassCard>
          </m.div>

          <m.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-3"
          >
            <GlassCard>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-[border-color,box-shadow] duration-300 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-[border-color,box-shadow] duration-300 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-[border-color,box-shadow] duration-300 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                {status.message && (
                  <m.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    className={`text-sm ${
                      status.type === "success" ? "text-emerald-400" : "text-rose-400"
                    }`}
                    role="alert"
                  >
                    {status.message}
                  </m.p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hover-scale inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-[box-shadow] duration-300 hover:shadow-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <FaPaperPlane className="text-sm" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </GlassCard>
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default memo(Contact);
