"use client";

import { useState } from "react";
import { Facebook, Instagram, Mail, MessageCircle, MoveUpRight } from "lucide-react";
import { InnerPage } from "@/components/inner-page";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <InnerPage
      eyebrow="Contact"
      title="Let's start a conversation."
      description="Planning a gathering, asking about the menu or just want to say hello? Reach the team directly or leave a note in this contact form preview."
    >
      <section className="container-shell grid gap-12 py-16 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="eyebrow">We&apos;d love to hear from you</span>
          <h2 className="display-font mt-4 text-4xl">Tell us what you have in mind.</h2>
          <p className="mt-5 text-sm leading-7 text-[#80616a]">
            You can reach Grubs & Giggles using the contact details below. The form is a frontend demo and doesn&apos;t send messages.
          </p>

          <div className="mt-8 space-y-5 border-t border-black/10 pt-6">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9a7882]">WhatsApp and phone</span>
              <a href="https://wa.me/2349165913158" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#8d2948]">
                <MessageCircle size={16} /> +234 916 591 3158
              </a>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9a7882]">Email</span>
              <a href="mailto:grubsandgiggles@gmail.com" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#8d2948]">
                <Mail size={16} /> grubsandgiggles@gmail.com
              </a>
            </div>
            <div className="border-t border-black/10 pt-6">
              <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9a7882]">Follow Grubs & Giggles</span>
              <div className="mt-4 flex flex-col gap-4">
                <a href="https://www.instagram.com/grubs_andgiggles/" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors hover:text-[#8d2948]"><Instagram size={16} /> Instagram <MoveUpRight size={12} /></a>
                <a href="https://www.facebook.com/p/Grubs-giggles-61591986261587/" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors hover:text-[#8d2948]"><Facebook size={16} /> Facebook <MoveUpRight size={12} /></a>
              </div>
              <p className="mt-2 text-[10px] text-[#9a7882]">TikTok profile not yet verified.</p>
            </div>
            <p className="text-[10px] leading-5 text-[#9a7882]">These details were found in public business listings and should be confirmed by the business before launch.</p>
          </div>
        </div>

        <div className="bg-[#f3e5e7] p-6 sm:p-9">
          {sent ? (
            <div className="py-12 text-center">
              <h3 className="display-font text-3xl">Message preview complete.</h3>
              <p className="mt-3 text-sm text-[#80616a]">Nothing was sent. Contact form integration will come later.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-xs font-bold text-[#8d2948]">Send another preview</button>
            </div>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="space-y-5">
              <label className="block text-xs font-semibold">Your name<input required className="form-field mt-2" placeholder="Name" /></label>
              <label className="block text-xs font-semibold">Email address<input required type="email" className="form-field mt-2" placeholder="you@example.com" /></label>
              <label className="block text-xs font-semibold">What&apos;s this about?<select className="form-field mt-2"><option>General enquiry</option><option>Catering</option><option>Menu question</option><option>Feedback</option></select></label>
              <label className="block text-xs font-semibold">Your message<textarea required rows={5} className="form-field mt-2" placeholder="Write your message..." /></label>
              <button className="rounded-full bg-[#5b1026] px-7 py-4 text-xs font-bold !text-white hover:bg-[#390a19]">Preview message</button>
              <p className="text-[10px] text-[#927b82]">Demo only. No personal information is stored or sent.</p>
            </form>
          )}
        </div>
      </section>
    </InnerPage>
  );
}
