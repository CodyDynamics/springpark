"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 340, damping: 28 };

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: spring },
};

const PLACEHOLDER = "https://placehold.co/800x600/f1f5f9/64748b/png";

const amenities = [
  {
    title: "The Clubhouse",
    description:
      "Relax on our expansive viewing deck after a rigorous match, enjoy premium dining options, or host your private events in our sophisticated member lounges.",
    image: `${PLACEHOLDER}?text=${encodeURIComponent("The Clubhouse")}`,
  },
  {
    title: "State-of-the-Art Gym",
    description:
      "Equipped with the latest cardio and strength training machines, our fitness center caters to all levels of your wellness journey in a pristine, motivating environment.",
    image: `${PLACEHOLDER}?text=${encodeURIComponent("State-of-the-Art Gym")}`,
  },
  {
    title: "Sand Volleyball",
    description:
      "Enjoy a friendly or competitive game on our professional-grade sand volleyball courts. Perfectly maintained for sunny afternoon matches and evening tournaments.",
    image: "/assets/amenities/IMG_6.jpg",
  },
  {
    title: "Resort Swimming Pool",
    description:
      "Dive into our Olympic-sized swimming pool or relax in the resort-style cabanas. The perfect oasis for family fun, fitness laps, or simply soaking up the sun.",
    image: "/assets/amenities/IMG_8.jpg",
  },
  {
    title: "Scenic Park Trail",
    description:
      "Explore miles of scenic, paved trails weaving through lush landscapes. Ideal for morning jogs, leisurely cycling, or peaceful evening strolls in nature.",
    image: `${PLACEHOLDER}?text=${encodeURIComponent("Scenic Park Trail")}`,
  },
];

export function AmenitiesView() {
  return (
    <main className="bg-white">
      <motion.header
        className="relative h-[360px] md:h-[520px] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/assets/amenities/IMG_1.jpg"
            alt="SpringPark tennis courts"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-linear-to-b from-white/0 to-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#4c93ff]/15 blur-3xl md:h-80 md:w-80"
          aria-hidden
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.header>

      <section className="relative z-10 -mt-16 pb-16 px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.h1 variants={item} className="text-4xl md:text-6xl lg:text-[64px] leading-tight mb-6 tracking-tight">
            Amenities
          </motion.h1>
          <motion.p variants={item} className="text-lg md:text-2xl font-light mb-10 text-[#11131E]/90">
            Discover a lifestyle of elegance, recreation, and community at SpringPark.
          </motion.p>
          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring} className="w-full sm:w-auto">
              <button type="button" className="btn-primary w-full rounded-[10px] sm:w-auto">
                Join / Register
              </button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring} className="w-full sm:w-auto">
              <button type="button" className="btn-outline w-full rounded-[10px] sm:w-auto">
                Contact Us
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      <AmenitiesSections />
    </main>
  );
}

type AmenitiesSectionsProps = {
  showBackToHome?: boolean;
};

export function AmenitiesSections({ showBackToHome = true }: AmenitiesSectionsProps) {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-12 space-y-24 md:space-y-32">
        {amenities.map((amenity, index) => {
          const reverse = index % 2 === 1;
          const isLocalImage = amenity.image.startsWith("/");
          return (
            <motion.article
              key={amenity.title}
              className={`flex flex-col items-center gap-12 lg:gap-24 ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...spring, delay: 0.05 }}
            >
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: reverse ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ...spring, delay: 0.08 }}
              >
                <motion.div
                  key={amenity.image}
                  className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.10)] aspect-4/3"
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={spring}
                >
                  <Image
                    src={amenity.image}
                    alt={amenity.title}
                    fill
                    sizes="(max-width: 1024px) 92vw, 580px"
                    className="object-cover"
                    loading={isLocalImage ? "eager" : "lazy"}
                  />
                </motion.div>
              </motion.div>
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: reverse ? -36 : 36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ...spring, delay: 0.12 }}
              >
                <motion.div
                  className="w-[108px] h-1 rounded bg-[#4c93ff] mb-6 origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
                <h2 className="text-3xl md:text-4xl mb-6">{amenity.title}</h2>
                <p className="text-lg text-[#171a1f]/70">{amenity.description}</p>
              </motion.div>
            </motion.article>
          );
        })}
      </section>

      <footer className="relative overflow-hidden bg-[#171a1f] py-24 px-6 text-center text-white">
        <motion.div
          className="pointer-events-none absolute -right-20 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#4c93ff]/20 blur-3xl"
          aria-hidden
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="relative z-10 mx-auto max-w-4xl"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.h2 variants={item} className="mb-6 text-3xl text-white md:text-5xl">
            Ready to Experience SpringPark?
          </motion.h2>
          <motion.p variants={item} className="mx-auto mb-12 max-w-3xl text-lg text-white/80 md:text-xl">
            Join our community today and gain access to unparalleled amenities and a vibrant social calendar.
          </motion.p>
          <motion.div variants={item} className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={spring} className="w-full sm:w-auto">
              <button type="button" className="btn-footer-cta-fill">
                Join / Register
              </button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={spring} className="w-full sm:w-auto">
              <button type="button" className="btn-footer-cta-outline">
                Contact Us
              </button>
            </motion.div>
          </motion.div>
          {showBackToHome ? (
            <motion.div variants={item} className="mt-10">
              <Link href="/" className="cursor-pointer text-white/70 underline underline-offset-4 transition-colors hover:text-white">
                Back to Home
              </Link>
            </motion.div>
          ) : null}
        </motion.div>
      </footer>
    </>
  );
}
