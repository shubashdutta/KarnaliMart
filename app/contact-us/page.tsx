"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Order Help",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        topic: "Order Help",
        message: "",
      });
    }, 400);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#E6F4EA] via-[#F5F9F6] to-[#E9F5EC] text-[#143625]">
      {/* Hero Header */}
      <section className="border-b border-[#00652c]/15 bg-gradient-to-br from-[#00652c] via-[#0d7a36] to-[#19873f] pt-24 pb-14 text-white sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#EAF7EE]">
            <Leaf className="h-3.5 w-3.5 text-[#A7F3B8]" aria-hidden="true" />
            <span>Karnali Mart • Organic Food</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Contact <span className="text-[#B7F2C4]">Karnali Mart.</span>
          </h1>

          <p className="mt-3 max-w-xl text-base text-white/90 sm:text-lg">
            Simple, pure organic food. Reach out for orders, bulk supply, or
            questions.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Contact Info Cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#00652c]/15 bg-gradient-to-b from-white to-[#EEF8F0] p-5 shadow-2xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00652c] text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-sm">
                    <h2 className="font-bold text-[#143625]">Email Us</h2>
                    <p className="mt-1 text-[#143625]/80">
                      Orders: support@karnalimart.com.np
                    </p>
                    <p className="text-[#143625]/80">
                      Care: care@karnalimart.com.np
                    </p>
                    <p className="text-[#143625]/80">
                      Bulk &amp; Wholesale: wholesale@karnalimart.com.np
                    </p>
                    <p className="text-[#143625]/80">
                      Gifting: gifting@karnalimart.com.np
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00652c]/15 bg-gradient-to-b from-white to-[#EEF8F0] p-5 shadow-2xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00652c] text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="text-sm">
                    <h2 className="font-bold text-[#143625]">Customer Care</h2>
                    <p className="mt-1 font-medium text-[#00652c]">
                      +977-1-4000000
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00652c]/15 bg-gradient-to-b from-white to-[#EEF8F0] p-5 shadow-2xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00652c] text-white">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="text-sm">
                    <h2 className="font-bold text-[#143625]">Hours</h2>
                    <p className="mt-1 text-[#143625]/80">10 AM - 7 PM</p>
                    <p className="text-[#143625]/80">Sunday to Friday</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00652c]/15 bg-gradient-to-b from-white to-[#EEF8F0] p-5 shadow-2xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00652c] text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="text-sm">
                    <h2 className="font-bold text-[#143625]">
                      Origin &amp; Store
                    </h2>
                    <p className="mt-1 text-[#143625]/80">
                      Pure organic food from Karnali farms to your home.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Simple Message Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#00652c]/15 bg-gradient-to-br from-white via-[#F4FAF5] to-[#E5F3E9] p-6 shadow-xs sm:p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
                  Send a Message
                </span>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#143625]">
                  How can we help?
                </h2>

                {submitted && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-2xl border border-[#00652c]/25 bg-[#DCEAD9] px-4 py-3 text-sm font-medium text-[#143625]"
                  >
                    Thank you! Your message has been received.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wide text-[#143625]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Enter your name"
                        className="mt-1.5 h-12 w-full rounded-xl border border-[#00652c]/20 bg-white px-4 text-sm text-[#143625] placeholder:text-[#143625]/50 focus:border-[#00652c] focus:outline-none focus:ring-2 focus:ring-[#00652c]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wide text-[#143625]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="mt-1.5 h-12 w-full rounded-xl border border-[#00652c]/20 bg-white px-4 text-sm text-[#143625] placeholder:text-[#143625]/50 focus:border-[#00652c] focus:outline-none focus:ring-2 focus:ring-[#00652c]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-bold uppercase tracking-wide text-[#143625]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData({ ...formData, topic: e.target.value })
                      }
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#00652c]/20 bg-white px-4 text-sm text-[#143625] focus:border-[#00652c] focus:outline-none focus:ring-2 focus:ring-[#00652c]/20"
                    >
                      <option value="Order Help">Order Help</option>
                      <option value="Organic Products">Organic Products</option>
                      <option value="Bulk & Wholesale">
                        Bulk &amp; Wholesale
                      </option>
                      <option value="Festive & Corporate Gifting">
                        Festive &amp; Corporate Gifting
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wide text-[#143625]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Write a short message..."
                      className="mt-1.5 w-full rounded-2xl border border-[#00652c]/20 bg-white p-4 text-sm text-[#143625] placeholder:text-[#143625]/50 focus:border-[#00652c] focus:outline-none focus:ring-2 focus:ring-[#00652c]/20"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#00652c] px-6 text-sm font-bold text-white shadow-xs transition hover:bg-[#143625] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <Link
                      href="/home/products"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00652c] hover:underline"
                    >
                      <span>Browse Organic Food</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
