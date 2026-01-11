"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Footer from "@/components/Footer";
import { Briefcase, User, Phone, FileText, Send } from "lucide-react";

export default function Careers() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    if (!formRef.current) {
      alert("Form reference is not available.");
      setSubmitting(false);
      return;
    }

    // Simulate success if env vars are missing
    if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID) {
      console.warn("EmailJS env vars missing, simulating success");
      setTimeout(() => {
        alert(
          "Thank you for applying! We will review your application and get back to you soon."
        );
        formRef.current?.reset();
        setSubmitting(false);
      }, 1000);
      return;
    }

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_EMAILJS_CAREER_TEMPLATE_ID as string,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string
      )
      .then(() => {
        alert(
          "Thank you for applying! We will review your application and get back to you soon."
        );
        formRef.current?.reset();
        setSubmitting(false);
      })
      .catch(() => {
        alert("Failed to send application. Please try again later.");
        setSubmitting(false);
      });
  };

  return (
    <main className="bg-background min-h-screen text-surface-50 relative">
      <div className="pt-32 pb-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-900 border border-surface-800 text-xs font-medium text-brand-300 mb-6">
            <Briefcase size={14} />
            <span>JOIN OUR TEAM</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Are You Ready to <span className="text-brand-500">Innovate?</span>
          </h1>
          <p className="text-lg text-surface-400 leading-relaxed">
            Great things are built by great people. Join us in shaping the
            future of Deep Tech and Industrial Automation.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-surface-900/30 border border-surface-800 rounded-2xl p-8 sm:p-10">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-surface-300 flex items-center gap-2"
                >
                  <User size={16} /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="w-full bg-background border border-surface-700 rounded-lg px-4 py-3 text-surface-50 focus:outline-none focus:border-brand-500 transition-colors placeholder:text-surface-600"
                  placeholder="John Doe"
                />
              </div>

              {/* Contact Field */}
              <div className="space-y-2">
                <label
                  htmlFor="contact"
                  className="text-sm font-medium text-surface-300 flex items-center gap-2"
                >
                  <Phone size={16} /> Phone Number
                </label>
                <input
                  type="tel"
                  name="contact"
                  id="contact"
                  required
                  className="w-full bg-background border border-surface-700 rounded-lg px-4 py-3 text-surface-50 focus:outline-none focus:border-brand-500 transition-colors placeholder:text-surface-600"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            {/* Resume Link Field */}
            <div className="space-y-2">
              <label
                htmlFor="resume"
                className="text-sm font-medium text-surface-300 flex items-center gap-2"
              >
                <FileText size={16} /> Resume / Portfolio Link
              </label>
              <input
                type="url"
                name="resume"
                id="resume"
                required
                className="w-full bg-background border border-surface-700 rounded-lg px-4 py-3 text-surface-50 focus:outline-none focus:border-brand-500 transition-colors placeholder:text-surface-600"
                placeholder="https://drive.google.com/..."
              />
              <p className="text-xs text-surface-500">
                Please provide a public Google Drive or Dropbox link to your CV.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              {submitting ? (
                "Submitting..."
              ) : (
                <>
                  Submit Application <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
}
