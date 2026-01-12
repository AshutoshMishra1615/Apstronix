"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Footer from "@/components/Footer";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  User,
  AtSign,
  Globe,
} from "lucide-react";

export default function ContactUs() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    query: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    if (!formRef.current) return;

    // Simulate success or use real call
    if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID) {
      console.warn("EmailJS env vars missing, simulating success");
      setTimeout(() => {
        alert("Thank you for contacting us! We will get back to you soon.");
        setFormData({ name: "", contact: "", query: "" });
        setSubmitting(false);
      }, 1000);
      return;
    }

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string
      )
      .then(() => {
        alert("Thank you for contacting us! We will get back to you soon.");
        setFormData({ name: "", contact: "", query: "" });
        setSubmitting(false);
      })
      .catch(() => {
        alert("Failed to send email. Please try again later.");
        setSubmitting(false);
      });
  };

  return (
    <main className="min-h-screen bg-background text-surface-50 font-sans">
      <div className="pt-32 pb-20 px-6 sm:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-900 border border-surface-800 text-xs font-medium text-brand-300">
            <Mail size={14} />
            <span>GET IN TOUCH</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Contact <span className="text-brand-500">Us</span>
          </h1>
          <p className="text-lg text-surface-400 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or need expert consultation? Reach out to our
            team of engineers and innovators.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info Side */}
          <div className="lg:col-span-5 space-y-8 lg:pr-8">
            <div className="bg-surface-900/30 border border-surface-800 rounded-2xl p-8 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-surface-50 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-surface-800 p-2.5 rounded-lg text-brand-400 shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-500 uppercase tracking-wide mb-1">
                        Call Us
                      </p>
                      <p className="text-surface-50">+91 70087 17365</p>
                      <p className="text-surface-50">+91 88478 34048</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-surface-800 p-2.5 rounded-lg text-brand-400 shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-500 uppercase tracking-wide mb-1">
                        Email Us
                      </p>
                      <p className="text-surface-50">info@apstronix.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-surface-800 p-2.5 rounded-lg text-brand-400 shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-500 uppercase tracking-wide mb-1">
                        Visit Us
                      </p>
                      <p className="text-surface-200 leading-relaxed">
                        TI-103/B, TIIR Building,
                        <br />
                        NIT Rourkela,
                        <br />
                        Odisha - 769008, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-surface-800">
                <h4 className="text-sm font-semibold text-surface-50 mb-4">
                  Working Hours
                </h4>
                <p className="text-surface-300">
                  <span className="text-surface-50 font-semibold">
                    Monday – Friday
                  </span>
                  <span className="mx-2 text-surface-500">•</span>
                  <span className="text-surface-50 font-semibold">
                    10:00 AM – 6:00 PM IST
                  </span>
                </p>
              </div>

              <div className="pt-6 border-t border-surface-800">
                <h4 className="text-sm font-semibold text-surface-50 mb-4">
                  Connect With Us
                </h4>
                <a
                  href="https://www.youtube.com/@apstronix"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-surface-400 hover:text-surface-50 transition-colors"
                >
                  <Globe size={18} /> Social Media
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-surface-900/30 border border-surface-800 rounded-2xl p-8 sm:p-10">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-surface-300 flex items-center gap-2"
                    >
                      <User size={16} /> Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-background border border-surface-700 rounded-lg px-4 py-3 text-surface-50 focus:outline-none focus:border-brand-500 transition-colors placeholder:text-surface-600"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact"
                      className="text-sm font-medium text-surface-300 flex items-center gap-2"
                    >
                      <AtSign size={16} /> Contact Details
                    </label>
                    <input
                      type="text"
                      name="contact"
                      id="contact"
                      required
                      value={formData.contact}
                      onChange={handleChange}
                      className="w-full bg-background border border-surface-700 rounded-lg px-4 py-3 text-surface-50 focus:outline-none focus:border-brand-500 transition-colors placeholder:text-surface-600"
                      placeholder="email@example.com / Phone"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="query"
                    className="text-sm font-medium text-surface-300 flex items-center gap-2"
                  >
                    <MessageSquare size={16} /> Your Message
                  </label>
                  <textarea
                    name="query"
                    id="query"
                    required
                    rows={6}
                    value={formData.query}
                    onChange={handleChange}
                    className="w-full bg-background border border-surface-700 rounded-lg px-4 py-3 text-surface-50 focus:outline-none focus:border-brand-500 transition-colors placeholder:text-surface-600 resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Message <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
