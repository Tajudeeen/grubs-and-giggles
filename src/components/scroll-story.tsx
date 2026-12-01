"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const moments = [
  {
    number: "01",
    eyebrow: "First, the flavour",
    title: "A little extra joy in every bite.",
    copy: "The kind of food that makes the table go quiet for a second, then brings everyone back for more.",
    image: "https://scontent-atl3-2.cdninstagram.com/v/t51.82787-15/878067955_18218753287347947_5172015668791421326_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&_nc_map=urlgen_bucketless&ig_cache_key=NDAxOTA4NjI2Mzc5NTEyMTMxNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTA4OC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=33sJrXeg18oQ7kNvwEvvw0A&_nc_oc=AdqO_jpFi_luzlIwW70VP2fP3TJWpDaybAMHezb1GxvygiQ-lo5eaMuMipSodhP5x34&_nc_zt=23&_nc_ht=scontent-atl3-2.cdninstagram.com&_nc_gid=AjUEs4gThonUhGz97aJ6Mg&_nc_ss=7bb8c&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQXQdT0-jfN3USPbTzn6m-vzrcJPRYdu4yTnTX-z3wJing&oe=6B150EC5",
    alt: "A freshly prepared Grubs and Giggles meal"
  },
  {
    number: "02",
    eyebrow: "Then, the people",
    title: "The best part is who pulls up a chair.",
    copy: "Friends, family, familiar faces and new memories. There's always room for one more.",
    image: "https://scontent-sjc3-1.cdninstagram.com/v/t51.82787-15/801580878_18207643273347947_6080619641481466337_n.jpg?stp=c299.0.897.897a_dst-jpg_e35_s640x640_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=C2w5imv10UUQ7kNvwFF_E39&_nc_oc=AdoW1HGeHKtQne__oZvVZulH0EFu0TJL0Uw2HxHir3jBk0fO5L0vBXQ_VcRlayNK2mU&_nc_zt=23&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_gid=MvMOGBfh68MJS7RndHyuBA&_nc_ss=7b789&_nc_ct=RQosPBUKFQIAAAA&oh=00_AQVpqOjMbro2sQfMYF_YFS6vXMQY8c-oQbN9KcK1rTYYQw&oe=6B15106E",
    alt: "A Grubs and Giggles celebration moment"
  },
  {
    number: "03",
    eyebrow: "Finally, the memories",
    title: "Make an occasion out of it.",
    copy: "From casual catch-ups to the big celebrations, let good food set the mood.",
    image: "https://scontent-phl2-1.cdninstagram.com/v/t51.82787-15/780210451_18203605867347947_7842068632870631997_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=Mzk2ODQ3MTIzMzU1MTY4NDAxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMjAwMC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=aHmCRn0oHJwQ7kNvwEou6km&_nc_oc=AdoWZk9GShHVOblLuanTKYobh2m_VTP4ho2OF1eu6nwnSPMuKuNsmIP2hXEnfhsYRpQ&_nc_zt=23&_nc_ht=scontent-phl2-1.cdninstagram.com&_nc_gid=yOz1BuuDaB7fBZlxRk955Q&_nc_ss=7bb8c&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQX5Io0dWG0iBOrR0i0mY8IwjbbDxi8Dad43f1UvgPS6aA&oe=6B151AEF",
    alt: "A catered spread ready for a celebration"
  }
];

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const firstOpacity = useTransform(scrollYProgress, [0, .08, .29, .38], [1, 1, 0, 0]);
  const secondOpacity = useTransform(scrollYProgress, [.28, .38, .61, .72], [0, 1, 1, 0]);
  const thirdOpacity = useTransform(scrollYProgress, [.61, .72, .94, 1], [0, 1, 1, 1]);
  const firstY = useTransform(scrollYProgress, [0, .35], ["0%", "-9%"]);
  const secondY = useTransform(scrollYProgress, [.3, .7], ["9%", "-5%"]);
  const thirdY = useTransform(scrollYProgress, [.65, 1], ["9%", "0%"]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reduceMotion) {
    return (
      <section className="bg-[#211c18] py-20 text-[#fff9f1]">
        <div className="container-shell">
          <p className="eyebrow !text-[#f4a16b]">The Grubs & Giggles feeling</p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {moments.map((moment) => (
              <article key={moment.number}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={moment.image} alt={moment.alt} fill sizes="(max-width:768px) 100vw,33vw" className="object-cover" />
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-[.2em] text-[#f4a16b]">{moment.eyebrow}</p>
                <h3 className="display-font mt-3 text-3xl leading-tight">{moment.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{moment.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[300svh] bg-[#211c18] text-[#fff9f1]">
      <div className="sticky top-0 flex h-[100svh] min-h-[650px] items-center overflow-hidden">
        <div className="absolute inset-0">
          {moments.map((moment, index) => {
            const opacity = index === 0 ? firstOpacity : index === 1 ? secondOpacity : thirdOpacity;
            return (
              <motion.div key={moment.number} style={{ opacity }} className="absolute inset-0">
                <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0">
                  <Image src={moment.image} alt={moment.alt} fill priority={index === 0} sizes="100vw" className="object-cover object-center" />
                </motion.div>
              </motion.div>
            );
          })}
          <div className="absolute inset-0 bg-gradient-to-r from-[#17120f]/95 via-[#17120f]/70 to-[#17120f]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17120f]/65 via-transparent to-[#17120f]/25" />
        </div>

        <div className="container-shell relative z-10 grid w-full gap-10 py-20 md:grid-cols-[1fr_.7fr] md:items-end">
          <div className="relative min-h-[360px] sm:min-h-[410px]">
            {moments.map((moment, index) => {
              const opacity = index === 0 ? firstOpacity : index === 1 ? secondOpacity : thirdOpacity;
              const y = index === 0 ? firstY : index === 1 ? secondY : thirdY;
              return (
                <motion.div key={moment.number} style={{ opacity, y }} className="absolute inset-0 flex max-w-[720px] flex-col justify-end">
                  <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#ffc095]">
                    <span className="h-px w-9 bg-[#e97832]" /> {moment.eyebrow}
                  </p>
                  <span className="display-font text-5xl leading-[.98] tracking-[-.055em] sm:text-7xl lg:text-[5.8rem]">{moment.title}</span>
                  <p className="mt-6 max-w-[420px] text-sm leading-7 text-white/70 sm:text-base">{moment.copy}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="hidden justify-self-end pb-3 md:block">
            <p className="text-right text-[10px] font-bold uppercase tracking-[.2em] text-white/60">A good time, in three parts</p>
            <p className="display-font mt-2 text-right text-5xl italic text-[#f4a16b]">01 / 03</p>
          </div>
          <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between">
            <div className="h-px w-28 overflow-hidden bg-white/25 sm:w-44">
              <motion.div style={{ width: progress }} className="h-full bg-[#e97832]" />
            </div>
            <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.2em] text-white/65">Keep scrolling <ArrowDown size={12} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
