"use client";

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import ChloeMascot from "@/components/sections/ChloeMascot";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    topic: "",
    message: "",
    howDidYouHear: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const emailInputRef = useRef<HTMLInputElement>(null);
  const [isEmailFocused, setIsEmailFocused] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          service: formData.topic,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          topic: "",
          message: "",
          howDidYouHear: "",
        });
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to submit form.");
      }
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "An error occurred. Please try again later."
      );
    }
  };

  return (
    <section className="section-spacing px-6 md:px-16 lg:px-20 relative bg-white overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute inset-0 bg-blueprint-lines opacity-10 pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Information */}
          <div className="lg:col-span-5 flex flex-col items-start text-slate-800">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-8 leading-[1.12] text-slate-900">
              We believe finding the right partner should be as simple as possible.
            </h2>
            <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed font-medium">
              Here's what happens next:
            </p>

            <div className="space-y-6 w-full mb-12">
              {[
                {
                  num: "1",
                  text: "You book a call with us using the form below.",
                },
                {
                  num: "2",
                  text: "During our first conversation, we'll explore your objectives and discuss how we can help you achieve them.",
                },
                {
                  num: "3",
                  text: "We'll then create a bespoke proposal and plan tailored to your requirements. We'll gather more details if required.",
                },
                {
                  num: "4",
                  text: "We start working with you to achieve your goals.",
                }
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-4">
                  <span className="text-2xl font-bold text-blue-600 mt-1 shrink-0 w-6">
                    {item.num}
                  </span>
                  <p className="text-base md:text-lg text-slate-500 leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Trust badge */}
            <div className="inline-flex items-center gap-4 px-6 py-4 rounded-full border border-gray-200 bg-gray-50 backdrop-blur-sm">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 border-2 border-white">
                  <CheckCircle2 size={16} className="text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-800 leading-none mb-1">
                  Solutions Directory
                </span>
                <div className="flex items-center gap-1 text-yellow-400 text-xs">
                  <span className="text-slate-500">100+ 5 star reviews</span>
                  {"★★★★★"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card & Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative flex flex-col items-center justify-center">
              <div className="relative z-20 -mb-[30px] drop-shadow-lg">
                 <ChloeMascot isFocused={isEmailFocused} inputRef={emailInputRef} />
              </div>
              <div className="glass-card rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 border border-blue-600/15 shadow-2xl relative bg-white w-full z-10 lg:w-[85%]">
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-slate-800 mb-2">
                Talk to us about your goals
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-8 leading-relaxed">
                Complete the form below and discover how we can help you.
              </p>

              {status === "success" ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <CheckCircle2
                    size={56}
                    className="text-green-500 mb-4 animate-bounce"
                  />
                  <h4 className="text-2xl font-bold font-heading text-slate-800 mb-2">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-slate-500 text-base max-w-md">
                    Thank you for reaching out. One of our engineering directors
                    will be in touch shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 btn-primary-luxury text-sm py-3 px-8 rounded-xl"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First name"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-[#e5e7eb]/60 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last name"
                        className="w-full px-4 py-3 rounded border border-gray-200 bg-[#e5e7eb]/60 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      onFocus={() => setIsEmailFocused(true)}
                      onBlur={() => setIsEmailFocused(false)}
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Work Email"
                      className="w-full px-4 py-3 rounded border border-gray-200 bg-[#e5e7eb]/60 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      What do you want to discuss? <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="topic"
                      name="topic"
                      required
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded border border-gray-200 bg-[#e5e7eb]/60 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors text-sm"
                    >
                      <option value="" disabled>Please Select</option>
                      <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                      <option value="Web & SaaS Development">Web &amp; SaaS Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="Product Design (UI/UX)">Product Design (UI/UX)</option>
                      <option value="QA & Software Testing">QA &amp; Software Testing</option>
                      <option value="Digital Transformation">Digital Transformation</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Anything else we should know before we talk?"
                      className="w-full px-4 py-3 rounded border border-gray-200 bg-[#e5e7eb]/60 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors text-sm resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="howDidYouHear"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      How did you hear about us?
                    </label>
                    <textarea
                      id="howDidYouHear"
                      name="howDidYouHear"
                      rows={3}
                      value={formData.howDidYouHear}
                      onChange={handleChange}
                      placeholder="Google, LinkedIn, Referral, etc. (Optional)"
                      className="w-full px-4 py-3 rounded border border-gray-200 bg-[#e5e7eb]/60 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors text-sm resize-none"
                    />
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Techomax Solution needs the contact information you provide to respond to your inquiry and discuss our engineering services. We respect your privacy and never share your information with third parties.
                  </p>

                  {status === "error" && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
                      <AlertCircle size={18} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-primary-luxury group w-full sm:w-auto disabled:opacity-60"
                    >
                      <span>{status === "loading" ? "Sending Message..." : "Send Message"}</span>
                      <Send size={16} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
