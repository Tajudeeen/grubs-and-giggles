"use client";

import { useState } from "react";
import { Instagram } from "lucide-react";
import { InnerPage } from "@/components/inner-page";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <InnerPage
      eyebrow="Contact"
      title="Let's start a conversation."
      description="Planning a gathering, asking about the menu or just want to say hello? Leave a note in this contact form preview."
    >
      <section className="container-shell grid gap-12 py-16 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="eyebrow">We'd love to hear from you</span>
          <h2 className="display-font mt-4 text-4xl">Tell us what you have in mind.</h2>
          <p className="mt-5 text-sm leading-7 text-[#756d65]">
            For this preview, use the sample contact details below. Replace them with the business's verified details before launch. This form is a frontend demo and doesn't send messages.
          </p>

          <div className="mt-8 space-y-5 border-t border-black/10 pt-6">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9a8b7f]">Sample phone</span>
              <p className="mt-1 text-sm font-semibold">+234 800 000 0000</p>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9a8b7f]">Sample email</span>
              <p className="mt-1 text-sm font-semibold">hello@example.com</p>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9a8b7f]">Instagram</span>
              <a
                href="https://www.instagram.com/grubsandgiggles/"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#e97832]"
              >
                <Instagram size={16} /> @grubsandgiggles
              </a>
              <p className="mt-1 text-[10px] text-[#9a8b7f]">Sample handle. Confirm the official account before launch.</p>
            </div>
            <p className="text-[10px] text-[#9a8b7f]">All contact details above are temporary demo placeholders.</p>
          </div>
        </div>

        <div className="bg-[#f2e7db] p-6 sm:p-9">
          {sent ? (
            <div className="py-12 text-center">
              <h3 className="display-font text-3xl">Message preview complete.</h3>
              <p className="mt-3 text-sm text-[#756d65]">Nothing was sent. Contact form integration will come later.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-xs font-bold text-[#e97832]">Send another preview</button>
            </div>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="space-y-5">
              <label className="block text-xs font-semibold">Your name<input required className="form-field mt-2" placeholder="Name" /></label>
              <label className="block text-xs font-semibold">Email address<input required type="email" className="form-field mt-2" placeholder="you@example.com" /></label>
              <label className="block text-xs font-semibold">What's this about?<select className="form-field mt-2"><option>General enquiry</option><option>Catering</option><option>Menu question</option><option>Feedback</option></select></label>
              <label className="block text-xs font-semibold">Your message<textarea required rows={5} className="form-field mt-2" placeholder="Write your message..." /></label>
              <button className="rounded-full bg-[#e97832] px-7 py-4 text-xs font-bold text-white">Preview message</button>
              <p className="text-[10px] text-[#8a7f75]">Demo only. No personal information is stored or sent.</p>
            </form>
          )}
        </div>
      </section>
    </InnerPage>
  );
}
