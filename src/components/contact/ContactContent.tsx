"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useToastStore } from "@/lib/store";

export function ContactContent() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const showToast = useToastStore((s) => s.showToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: siteConfig.company.email, href: `mailto:${siteConfig.company.email}` },
    { icon: Phone, label: "Phone", value: siteConfig.company.phone },
    { icon: MapPin, label: "Address", value: `${siteConfig.company.addressLine1}, ${siteConfig.company.city}, ${siteConfig.company.state} ${siteConfig.company.zip}` },
  ];

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <div className="bg-[#0D3B3B] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">Contact Us</h1>
          <p className="text-white/70 mt-2">We're here to help with any questions or concerns.</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Info */}
          <div>
            <h2 className="font-display font-bold text-xl text-[#0D3B3B] mb-6">Get in Touch</h2>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-4 bg-white rounded-xl p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFB627] flex-shrink-0">
                    <info.icon size={20} className="text-[#0D3B3B]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-sm font-medium text-[#0D3B3B] hover:underline">{info.value}</a>
                    ) : (
                      <p className="text-sm font-medium text-[#1A1A1A]">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-6">
            <h2 className="font-display font-bold text-xl text-[#0D3B3B] mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627] resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
