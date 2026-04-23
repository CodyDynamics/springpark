"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { AmenitiesSections } from "@/components/amenities/amenities-view";
import { Button } from "@/components/ui/button";
import { features, footerColumns, leagues, memberAvatars, navLinks, pros } from "@/components/landing/data";

const spring = { type: "spring" as const, stiffness: 360, damping: 28 };

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: spring },
};

function SectionHeading({
  title,
  description,
  className = "",
}: {
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.28 }}
      className={className}
    >
      <motion.h2 variants={staggerItem} className="text-4xl font-bold mb-6">
        {title}
      </motion.h2>
      <motion.p variants={staggerItem} className="text-lg text-slate-500">
        {description}
      </motion.p>
    </motion.div>
  );
}

export function LandingPage() {
  const scrollToAmenities = () => {
    document.getElementById("home-amenities")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header
        className="site-header"
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring, delay: 0.04 }}
      >
        <div className="site-container h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src="/assets/IMG_3.svg" alt="CodyReserve Logo" width={32} height={32} />
            <span className="text-white font-semibold text-3xl tracking-tight">Springpark</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item}
                href="#"
                className="cursor-pointer text-white/80 hover:text-white text-base font-bold transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={spring} className="hidden lg:block">
              <Button className="btn-ghost-light">
                <Image src="/assets/IMG_1.svg" alt="" width={16} height={16} />
                Book A Court
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={spring}>
              <Button className="btn-secondary">
                <Image src="/assets/IMG_2.svg" alt="" width={16} height={16} />
                Join the Club
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <main className="overflow-x-hidden">
        <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#fafafb] overflow-hidden">
          <div className="site-container grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.span
                variants={staggerItem}
                className="inline-block bg-gray-100 text-[#1e2128] text-xs font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-wider"
              >
                Premier Tennis Destination
              </motion.span>
              <motion.h1
                variants={staggerItem}
                className="text-5xl lg:text-6xl font-bold text-[#171a1f] leading-[1.1] mb-6 text-balance"
              >
                Elevate Your Game in <span className="text-gradient">Extraordinary</span> Surroundings.
              </motion.h1>
              <motion.p variants={staggerItem} className="text-lg lg:text-xl text-[#565d6d] mb-10 max-w-xl">
                Experience championship-quality courts, elite instruction, and a vibrant social community at SpringPark
                Tennis Club. Your premium athletic lifestyle starts here.
              </motion.p>
              <motion.div variants={staggerItem} className="flex flex-wrap gap-4 mb-12">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring}>
                  <Button className="btn-primary">
                    Explore Memberships
                    <Image src="/assets/IMG_6.svg" alt="" width={16} height={16} />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring}>
                  <Button variant="outline" className="btn-outline">
                    Book a Tour
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div variants={staggerItem} className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {memberAvatars.map((image, index) => (
                    <motion.div
                      key={image}
                      initial={{ opacity: 0, scale: 0.5, x: -12 }}
                      whileInView={{ opacity: 1, scale: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ ...spring, delay: index * 0.06 }}
                    >
                      <Image
                        src={image}
                        width={40}
                        height={40}
                        alt={`Member ${index + 1}`}
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-[#565d6d]">
                  Join over <span className="font-bold text-[#171a1f]">200+</span> active members.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative w-full max-w-[500px] lg:ml-auto"
              initial={{ opacity: 0, x: 48, rotate: 1 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...spring, delay: 0.08 }}
            >
              <div className="relative z-10 min-h-[520px]">
                <motion.div
                  className="relative ml-auto w-[82%] aspect-[4/4.6] overflow-hidden rounded-[18px] shadow-[0_18px_50px_rgba(15,23,42,0.14)]"
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={spring}
                >
                  <Image
                    src="/assets/IMG_4.webp"
                    alt="Tennis Court"
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                  />
                </motion.div>

                <motion.div
                  className="absolute left-0 bottom-1 w-[62%] aspect-4/3 overflow-hidden rounded-[16px] border-[3px] border-white bg-white shadow-[0_16px_36px_rgba(15,23,42,0.22)]"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: 0.2 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                >
                  <Image
                    src="/assets/IMG_5.jpg"
                    alt="Tennis Action"
                    fill
                    sizes="(max-width: 1024px) 65vw, 320px"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section-spacing bg-white">
          <div className="site-container text-center mb-16">
            <SectionHeading
              title="A Legacy of Excellence"
              description="Founded on a passion for the sport and a commitment to community, SpringPark offers an unparalleled country club experience. Beyond our meticulously maintained courts, our historic clubhouse serves as the heart of our vibrant social scene."
            />
          </div>
          <div className="site-container flex flex-col lg:flex-row items-stretch">
            <motion.div
              className="lg:w-7/12 overflow-hidden rounded-l-xl"
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={spring}
            >
              <Image src="/assets/IMG_11.webp" alt="Clubhouse Exterior" width={900} height={600} className="w-full h-full object-cover min-h-[400px]" />
            </motion.div>
            <motion.div
              className="lg:w-5/12 bg-[#dee1e6] p-12 lg:p-20 flex flex-col items-center justify-center text-center relative rounded-r-xl"
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ...spring, delay: 0.08 }}
            >
              <div className="absolute top-12 flex flex-col items-center">
                <Image
                  src="/assets/IMG_12.svg"
                  alt="Clubhouse Icon"
                  width={80}
                  height={80}
                  className="mb-4 size-20"
                />
                <div className="w-24 h-1 bg-gray-300" />
              </div>
              <h3 className="text-3xl font-bold mb-6 mt-16">The SpringPark Clubhouse</h3>
              <p className="text-lg text-[#11131E]/90 mb-10">
                Relax on our expansive viewing deck after a rigorous match, enjoy premium dining options, or host your
                private events in our sophisticated member lounges.
              </p>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring}>
                <button
                  type="button"
                  onClick={scrollToAmenities}
                  className="btn-primary inline-flex cursor-pointer items-center justify-center"
                >
                  View Amenities
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="section-spacing bg-[#fafafb]">
          <div className="site-container grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                title="More Than Just Tennis"
                description="While our courts are the centerpiece, our expansive grounds offer a variety of ways to stay active and engaged with family and friends."
              />
              <div className="space-y-10 mt-12">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="flex gap-6"
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ ...spring, delay: index * 0.07 }}
                    whileHover={{ x: 6 }}
                  >
                    <motion.div
                      className="shrink-0 w-14 h-14 bg-[#2E64D1]/10 rounded-full flex items-center justify-center"
                      whileHover={{ scale: 1.08, rotate: [0, -6, 6, 0] }}
                      transition={{ duration: 0.45 }}
                    >
                      <Image src={feature.icon} alt="" width={24} height={24} />
                    </motion.div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                      <p className="text-[#565d6d]">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...spring, delay: 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <Image src="/assets/IMG_13.webp" alt="Club Grounds" width={900} height={760} className="w-full h-full object-cover aspect-[4/3.5]" />
            </motion.div>
          </div>
        </section>

        <section className="section-spacing bg-white">
          <div className="site-container flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <SectionHeading
                title="Competitive Play for Every Level"
                description="Join one of our active leagues to test your skills, improve your game, and meet fellow tennis enthusiasts. We offer structured play for all ratings."
              />
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring} className="mt-6 md:mt-0">
              <Button variant="outline" className="btn-outline">
                View Full Schedule
              </Button>
            </motion.div>
          </div>
          <div className="site-container grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leagues.map((league, index) => (
              <motion.article
                key={league.title}
                className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...spring, delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(15, 23, 42, 0.12)" }}
              >
                <div className="w-12 h-12 bg-[#4c93ff] rounded-lg flex items-center justify-center mb-6">
                  <Image src={league.icon} alt="" width={24} height={24} />
                </div>
                <h4 className="text-xl font-bold mb-2">{league.title}</h4>
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-2 h-2 bg-[#2E64D1] rounded-full" />
                  <span className="text-sm text-[#565d6d] font-medium">{league.rating}</span>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-sm text-[#565d6d]">Schedule:</span>
                    <span className="text-sm font-semibold">{league.schedule}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-sm text-[#565d6d]">Format:</span>
                    <span className="text-sm font-semibold">{league.format}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#565d6d]">Registration:</span>
                    <span className="text-sm font-semibold">{league.registration}</span>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={spring}>
                  <Button variant="secondary" className="w-full btn-muted">
                    Register for League
                  </Button>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-spacing bg-[#fafafb]">
          <div className="site-container text-center mb-16">
            <SectionHeading
              title="Meet Our Pros"
              description="Learn from the best. Our USPTA certified professionals bring decades of collegiate and professional experience to help you refine your technique."
              className="max-w-3xl mx-auto"
            />
          </div>
          <motion.div
            className="site-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {pros.map((pro) => (
              <motion.div
                key={pro.name}
                variants={staggerItem}
                className="text-center group"
                whileHover={{ y: -6 }}
                transition={spring}
              >
                <motion.div
                  className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-lg"
                  whileHover={{ scale: 1.04 }}
                  transition={spring}
                >
                  <Image src={pro.image} alt={pro.name} width={440} height={560} className="w-full h-full object-cover" />
                </motion.div>
                <h4 className="text-xl font-bold mb-1">{pro.name}</h4>
                <p className="text-[#2E64D1] font-medium">{pro.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="relative py-24 bg-[#4c93ff] overflow-hidden">
          <motion.div
            className="pointer-events-none absolute top-0 right-0 h-[800px] w-[800px] rounded-full bg-white/5 blur-[64px] -translate-y-1/2 translate-x-1/4"
            aria-hidden
            animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="site-container text-center relative z-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <motion.h2 variants={staggerItem} className="text-4xl lg:text-5xl font-bold text-white mb-8">
              Ready to Step Onto the Court?
            </motion.h2>
            <motion.p variants={staggerItem} className="text-xl text-white/90 max-w-3xl mx-auto mb-12">
              Experience the SpringPark difference. Secure your membership today or reach out to our team to schedule a
              private tour of the facilities.
            </motion.p>
            <motion.div variants={staggerItem} className="mb-20 flex flex-wrap justify-center gap-4 sm:gap-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} transition={spring}>
                <button type="button" className="btn-footer-cta-fill">
                  Join / Register
                </button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} transition={spring}>
                <button type="button" className="btn-footer-cta-outline">
                  Contact Us
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        <section id="home-amenities" className="bg-white pt-20">
          <div className="site-container mb-4 text-center">
            <h2 className="text-4xl font-bold text-[#171a1f]">Amenities</h2>
            <p className="mt-3 text-lg text-[#565d6d]">Discover what SpringPark offers beyond the courts.</p>
          </div>
          <AmenitiesSections showBackToHome={false} />
        </section>
      </main>

      <footer className="bg-[#171a1f] text-white pt-20 pb-10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <span className="text-[#171a1f] text-[10px] font-bold">S</span>
                </div>
                <span className="text-lg font-bold tracking-tight">SpringPark</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                A premier destination for tennis, fitness, and social connection. Serving the community since 1985.
              </p>
            </div>
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h5 className="text-white/90 font-semibold mb-6">{column.title}</h5>
                <ul className="space-y-4 text-sm text-white/60">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="cursor-pointer hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h5 className="text-white/90 font-semibold mb-6">Connect</h5>
              <div className="flex gap-4 mb-6">
                <a href="#" className="cursor-pointer text-white/60 hover:text-white transition-colors">
                  <Image src="/assets/IMG_28.svg" alt="Facebook" width={20} height={20} />
                </a>
                <a href="#" className="cursor-pointer text-white/60 hover:text-white transition-colors">
                  <Image src="/assets/IMG_29.svg" alt="Instagram" width={20} height={20} />
                </a>
                <a href="#" className="cursor-pointer text-white/60 hover:text-white transition-colors">
                  <Image src="/assets/IMG_30.svg" alt="Twitter" width={20} height={20} />
                </a>
              </div>
              <p className="text-sm text-white/60">Subscribe to our newsletter for court updates and event news.</p>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 grid md:grid-cols-3 gap-12 mb-12">
            <div className="flex flex-col items-center">
              <Image src="/assets/IMG_25.svg" alt="" width={24} height={24} className="mb-4" />
              <p className="text-white/85 text-sm">123 Racquet Club Way</p>
              <p className="text-white/85 text-sm">Springfield, TX 75001</p>
            </div>
            <div className="flex flex-col items-center">
              <Image src="/assets/IMG_26.svg" alt="" width={24} height={24} className="mb-4" />
              <p className="text-white/85 text-sm">(555) 123-4567</p>
              <p className="text-white/85 text-sm">Mon-Sun: 7am - 10pm</p>
            </div>
            <div className="flex flex-col items-center">
              <Image src="/assets/IMG_27.svg" alt="" width={24} height={24} className="mb-4" />
              <p className="text-white/85 text-sm">membership@springpark.com</p>
              <p className="text-white/85 text-sm">Response within 24hrs</p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/50">© 2026 SpringPark Tennis Club. All rights reserved.</p>
            <div className="flex gap-8 text-xs text-white/50">
              <a href="#" className="cursor-pointer hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="cursor-pointer hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
