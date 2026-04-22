import { Button } from "@/components/ui/button";
import { ChevronDown, MapPin, Users, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import GlobalPresenceMap from "@/components/GlobalPresenceMap";
import TrustedPartnersCarousel from "@/components/TrustedPartnersCarousel";
import TeamPhotoCarousel from "@/components/TeamPhotoCarousel";

/**
 * Design Philosophy: Modern, Professional Tech Company
 * - Custom Nulshock font for bold headings
 * - Clean cyan/turquoise accents with dark navy text
 * - Ample whitespace and breathing room
 * - Scroll-triggered animations and counter effects
 * - Interactive maps and slider galleries
 */

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: "0px 0px -100px 0px" },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
  viewport: { once: true, margin: "0px 0px -100px 0px" },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  viewport: { once: true, margin: "0px 0px -100px 0px" },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

// Counter animation component
const Counter = ({ target, duration = 2 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = target / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return <span ref={ref}>{count}</span>;
};

// Slider component
const Slider = ({ items }: { items: { id: number; label: string }[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + items.length) % items.length);
  };

  return (
    <div className="relative w-full h-96 bg-white rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden">
      <motion.div
        key={currentIndex}
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
        className="absolute w-full h-full flex items-center justify-center"
      >
        <div className="text-center">
          <p className="text-gray-400 font-medium text-lg">{items[currentIndex].label}</p>
        </div>
      </motion.div>

      {/* Navigation buttons */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 z-10 p-2 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-4 z-10 p-2 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-4 flex gap-2">
        {items.map((_, idx) => (
          <motion.button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`w-2 h-2 rounded-full transition ${idx === currentIndex ? "bg-cyan-600" : "bg-gray-300"}`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </div>
  );
};

// Timeline item component with scroll animation
const TimelineItem = ({
  year,
  title,
  desc,
  image,
  isLeft,
  index,
}: {
  year: string;
  title: string;
  desc: string;
  image: string;
  isLeft: boolean;
  index: number;
}) => {
  return (
    <motion.div
      className="relative mb-6"
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
    >
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${isLeft ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
        {/* Image */}
        <motion.div
          className={`bg-gray-300 rounded-lg h-64 flex items-center justify-center ${isLeft ? "md:order-1" : "md:order-2"}`}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center">
            <p className="text-gray-500 font-medium">Timeline Image {year}</p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className={isLeft ? "md:order-2" : "md:order-1"}
          whileHover={{ x: isLeft ? 10 : -10 }}
          transition={{ duration: 0.3 }}
        >
          <motion.p
            className="text-sm font-bold text-cyan-600 uppercase mb-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {year}
          </motion.p>
          <motion.h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-cyan-600 transition">
            {title}
          </motion.h3>
          <p className="text-gray-600 leading-relaxed">{desc}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [sliderItems] = useState([
    { id: 1, label: "Partner 1" },
    { id: 2, label: "Partner 2" },
    { id: 3, label: "Partner 3" },
  ]);

  const [teamSliderItems] = useState([
    { id: 1, label: "Team Member 1" },
    { id: 2, label: "Team Member 2" },
    { id: 3, label: "Team Member 3" },
  ]);

  const scrollToNext = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <motion.nav
        className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            className="text-2xl font-bold text-cyan-600"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            CYTRON
          </motion.div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            {["About", "Values", "Team"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group"
                whileHover={{ color: "#06B6D4" }}
                transition={{ duration: 0.2 }}
              >
                {item}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-cyan-600"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="bg-gradient-to-b from-cyan-50 to-white py-20 md:py-32 relative overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 bg-cyan-100 rounded-full opacity-20"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-50 rounded-full opacity-10"
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.p
            className="text-xs md:text-sm font-semibold text-cyan-600 uppercase tracking-widest mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            About Cytron Technology
          </motion.p>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "Nulshock, sans-serif" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gray-900 font-bold">Simplifying Smart Technology</span>
            <br />
            <motion.span
              className="text-cyan-600 inline-block font-normal"
              style={{ fontFamily: "Nulshock, sans-serif" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              For Education and Industry
            </motion.span>
          </motion.h1>

          <motion.div
            className="flex justify-center mt-8 cursor-pointer"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={scrollToNext}
          >
            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
              <ChevronDown className="text-cyan-600" size={32} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section id="about" className="bg-cyan-50 py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto" {...fadeInUp}>
            <motion.p
              className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4"
              {...fadeInUp}
            >
              Who We Are
            </motion.p>
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Nulshock, sans-serif" }}
              {...fadeInUp}
            >
              Practical Electronics, Built with Purpose
            </motion.h2>
            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              {...fadeInUp}
            >
              Cytron Technology Sdn. Bhd is a technology company dedicated to developing innovative solutions for industrial and automation applications to makers, educators, and professionals. We create technology that is accessible and impactful.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* How We Build Section */}
      <section className="py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto mb-6" {...fadeInUp}>
            <p className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4">
              How We Build
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "Nulshock, sans-serif" }}>
              We Circulate Up by Engineers, For Engineers
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              With an in-house design and engineering team, we developed our own products from the ground up covering design, manufacturing, and community. Guided by our users' perspective to ensure practicality, reliability, and ease of use.
            </p>
          </motion.div>

          {/* Three Pillars */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          >
            {[
              { icon: "🎨", title: "Design", desc: "User-centered design" },
              { icon: "⚙️", title: "Manufacturing", desc: "Quality production" },
              { icon: "🤝", title: "Community", desc: "Strong ecosystem" },
            ].map((pillar) => (
              <motion.div
                key={pillar.title}
                className="text-center p-6 rounded-lg bg-white border border-gray-100 cursor-pointer"
                variants={staggerItem}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px rgba(6, 182, 212, 0.1)",
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-5xl mb-4 inline-block"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  {pillar.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 uppercase">
                  {pillar.title}
                </h3>
                <p className="text-gray-600">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story - Timeline Section (Side by Side) */}
      <section className="bg-gray-50 py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-4xl mx-auto mb-16" {...fadeInUp}>
            <p className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4">
              Our Story
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: "Nulshock, sans-serif" }}>
              Two Decades of Building,
              <br />
              One Step at a Time
            </h2>
          </motion.div>

          {/* Timeline Items */}
          <div className="max-w-5xl mx-auto space-y-12">
            <TimelineItem
              year="2005"
              title="Empowering Makers"
              desc="Founded by students passionate about technology and robotics."
              image="timeline-2005"
              isLeft={true}
              index={0}
            />
            <TimelineItem
              year="2017"
              title="Empowering Makers"
              desc="Built a trusted community of hobbyists, educators, and engineers."
              image="timeline-2017"
              isLeft={false}
              index={1}
            />
            <TimelineItem
              year="Today"
              title="Today"
              desc="A team of 50+ dedicated professionals driving innovation across Southeast Asia and beyond."
              image="timeline-today"
              isLeft={true}
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Our Impact Section with Counter Animation */}
      <section className="py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto mb-6" {...fadeInUp}>
            <p className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "Nulshock, sans-serif" }}>
              Today, our solutions are trusted across Industrial, automation, and educational environments.
            </h2>
          </motion.div>

          {/* Impact Stats with Counter Animation */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          >
            {[
              { number: 50, label: "Projects", suffix: "+" },
              { number: 20, label: "Industries", suffix: "+" },
              { number: 4, label: "Countries", suffix: "+" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center p-6 bg-cyan-50 rounded-lg cursor-pointer"
                variants={staggerItem}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#E0F7FA",
                  boxShadow: "0 10px 30px rgba(6, 182, 212, 0.15)",
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.p
                  className="text-4xl md:text-5xl font-bold text-cyan-600 mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Counter target={stat.number} duration={2} />
                  {stat.suffix}
                </motion.p>
                <p className="text-gray-700 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Global Presence Section with Interactive Map */}
      <section className="bg-gray-50 py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.p
            className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4 text-center"
            {...fadeInUp}
          >
            Global Presence
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center"
            style={{ fontFamily: "Nulshock, sans-serif" }}
            {...fadeInUp}
          >
            Our Presence Across the Region
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 text-center mb-6 max-w-2xl mx-auto"
            {...fadeInUp}
          >
            We have expanded our operations across Southeast Asia, with offices in Vietnam, Thailand, and Malaysia, serving innovative companies and driving technological advancement across the region.
          </motion.p>

          <div className="w-full mb-6">
            {/* Premium World Map with Visible Continents */}
            <motion.div
              {...scaleIn}
              whileHover={{
                scale: 1.01,
              }}
            >
              <GlobalPresenceMap />
            </motion.div>
          </div>


        </div>
      </section>

      {/* Our Values Section */}
      <section id="values" className="py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto mb-6" {...fadeInUp}>
            <p className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4">
              Our Values
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: "Nulshock, sans-serif" }}>
              Our culture is rooted in five core values: Ownership, Teamwork, Customer-Centric, Learn, and Change guiding how we work, collaborate, and continuously evolve in a fast-changing technology landscape.
            </h2>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            className="grid md:grid-cols-5 gap-6 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          >
            {[
              { icon: "👤", title: "Ownership" },
              { icon: "🤝", title: "Teamwork" },
              { icon: "💼", title: "Customer-Centric" },
              { icon: "📚", title: "Learn" },
              { icon: "🔄", title: "Change" },
            ].map((value) => (
              <motion.div
                key={value.title}
                className="text-center p-6 bg-cyan-50 rounded-lg cursor-pointer"
                variants={staggerItem}
                whileHover={{
                  y: -12,
                  backgroundColor: "#E0F7FA",
                  boxShadow: "0 20px 40px rgba(6, 182, 212, 0.2)",
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-4xl mb-4"
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {value.icon}
                </motion.div>
                <h3 className="font-bold text-gray-900 uppercase text-sm">
                  {value.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trusted Partners Section - Slider Gallery */}
      <section className="bg-gray-50 py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.p
            className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4 text-center"
            {...fadeInUp}
          >
            Trusted by Industry Partners
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center"
            style={{ fontFamily: "Nulshock, sans-serif" }}
            {...fadeInUp}
          >
            We work closely with leading technology partners to bring practical, reliable, and scalable solutions to real-world environments.
          </motion.h2>

          {/* Partner Carousel - Auto-scrolling */}
          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <TrustedPartnersCarousel />
          </motion.div>
        </div>
      </section>

      {/* Behind Every Solution Section - Slider Gallery */}
      <section className="py-8 md:py-10">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-2xl mx-auto text-center mb-6" {...fadeInUp}>
            <p className="text-xs font-semibold text-cyan-600 uppercase tracking-widest mb-4">
              Behind Every Solution
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "Nulshock, sans-serif" }}>
              There's a Team
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              From ideas to real-world solutions, everything we build is driven by a team that believes technology should be practical, reliable, and accessible to everyone.
            </p>
          </motion.div>

          {/* Team Photo Carousel */}
          <motion.div
            className="max-w-3xl mx-auto mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <TeamPhotoCarousel items={teamSliderItems} autoPlayInterval={5000} />
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg"
              >
                Meet The Team
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="bg-gray-900 text-white py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-4">
            <div>
              <h3 className="font-bold text-lg mb-4">CYTRON</h3>
              <p className="text-gray-400 text-sm">
                Simplifying smart technology for education and industry.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {["About", "Careers", "Blog"].map((link) => (
                  <motion.li
                    key={link}
                    whileHover={{ x: 5, color: "#06B6D4" }}
                  >
                    <a href="#" className="transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {["Electronics", "Robotics", "Solutions"].map((link) => (
                  <motion.li
                    key={link}
                    whileHover={{ x: 5, color: "#06B6D4" }}
                  >
                    <a href="#" className="transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {["LinkedIn", "Twitter", "Contact"].map((link) => (
                  <motion.li
                    key={link}
                    whileHover={{ x: 5, color: "#06B6D4" }}
                  >
                    <a href="#" className="transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
          <motion.div
            className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2026 Cytron Technology. All rights reserved.</p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
