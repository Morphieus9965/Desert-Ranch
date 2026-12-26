import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ChevronDown, Check, Award, ShieldCheck, Clock, FileText,
  MessageCircle, Zap, Mail, ArrowDown, Mountain, Sparkles, Quote,
  Star, Download
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Small helpers                                                      */
/* ------------------------------------------------------------------ */
function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

function Section({ id, children, className = '' }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`w-full ${className}`}>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */
function Header() {
  const scrolled = useScrolled(50);
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Sample Work', href: '#sample' },
    { label: 'About', href: '#about' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.06)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-terracotta text-white flex items-center justify-center shadow-md shadow-terracotta/20 group-hover:scale-105 transition-transform">
            <Mountain size={20} strokeWidth={2.2} />
          </div>
          <div className="leading-none">
            <div className="font-heading font-extrabold text-[1.05rem] text-dark tracking-tight">Desert Reach</div>
            <div className="text-[0.65rem] font-body font-medium text-terracotta tracking-wide uppercase">Content</div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3.5 py-2 text-[0.82rem] font-body font-medium text-dark/80 hover:text-terracotta rounded-full hover:bg-terracotta/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#pricing"
            className="ml-3 px-5 py-2.5 text-[0.82rem] font-heading font-bold text-white bg-terracotta rounded-full shadow-lg shadow-terracotta/20 hover:bg-[#b4552e] hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Book the Deal
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl hover:bg-dark/5 transition-colors text-dark"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-cream/98 backdrop-blur-xl border-b border-dark/5"
          >
            <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 text-[0.95rem] font-body font-medium text-dark/90 hover:text-terracotta hover:bg-terracotta/5 rounded-xl transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-3 px-5 py-3 text-center text-[0.95rem] font-heading font-bold text-white bg-terracotta rounded-xl shadow-lg shadow-terracotta/20"
              >
                Book the Deal
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <Section id="hero" className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-roof.jpg"
          alt="Phoenix tile roof home"
          className="w-full h-full object-cover scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-dark/60 to-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-dark/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-16 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/95 text-[0.75rem] font-body font-medium mb-7 shadow-lg shadow-black/5">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              Serving Phoenix Roofing Companies — 3 Clients Only Per Month
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.1] text-white tracking-tight text-balance mb-6"
          >
            Get More Roofing Calls Before Monsoon Season Hits
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="font-body text-lg sm:text-xl leading-relaxed text-white/90 mb-10 max-w-2xl text-balance"
          >
            I'm Tim — I write SEO blogs and social captions that rank on Google and bring Phoenix roofers real leads.
            <span className="block mt-1.5 text-white font-body font-semibold">Portfolio special: just $97 for your first full package.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#sample"
              className="inline-flex items-center gap-2.5 px-7 py-4 font-heading font-bold text-[0.95rem] text-dark bg-white rounded-full shadow-2xl shadow-black/10 hover:bg-cream hover:-translate-y-0.5 transition-all"
            >
              See My Sample Work
              <ArrowDown size={18} />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2.5 px-7 py-4 font-heading font-bold text-[0.95rem] text-white bg-terracotta rounded-full shadow-2xl shadow-terracotta/30 hover:bg-[#b4552e] hover:-translate-y-0.5 transition-all ring-2 ring-white/20"
            >
              Book the $97 Deal
            </a>
          </motion.div>

          {/* Trust badges row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-14 flex flex-wrap items-center gap-6 text-white/70 text-[0.8rem] font-body font-medium"
          >
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} /> Verified Phoenix Roofer Reviews</span>
            <span className="w-1 h-1 rounded-full bg-white/30 hidden sm:block" />
            <span className="flex items-center gap-1.5"><Clock size={16} /> 2-Hour Email Response</span>
            <span className="w-1 h-1 rounded-full bg-white/30 hidden sm:block" />
            <span className="flex items-center gap-1.5"><Award size={16} /> 3-Client Monthly Limit</span>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */
function Services() {
  const cards = [
    {
      icon: FileText,
      title: 'SEO Blog Posts',
      desc: '4 long-form articles optimized for local Phoenix search terms — from "Phoenix roof repair cost" to "monsoon leak fixes." Written to rank and convert.',
      highlight: 'Local keyword targeting',
    },
    {
      icon: MessageCircle,
      title: 'Social Media Captions',
      desc: '7 ready-to-post Facebook captions every week so your page stays active, builds trust, and drives leads without you writing a word.',
      highlight: 'Weekly, ready to copy-paste',
    },
    {
      icon: Zap,
      title: 'Monsoon Content Strategy',
      desc: 'Timely, educational content that educates homeowners before storm season arrives — so you become the roofer they call first.',
      highlight: 'Seasonal, high-intent timing',
    },
  ];

  return (
    <Section id="services" className="py-24 bg-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-[0.75rem] font-heading font-extrabold tracking-[0.2em] text-terracotta uppercase mb-3">What I Deliver</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-dark tracking-tight mb-4 text-balance">Content That Turns Searchers Into Phone Calls</h2>
          <p className="font-body text-dark/70 text-lg leading-relaxed">No fluff. No corporate jargon. Just the blogs and captions that get Phoenix roofers more calls before the rain hits.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
              className="group relative bg-white rounded-3xl p-8 shadow-[0_4px_40px_rgba(0,0,0,0.04)] border border-dark/[0.04] hover:shadow-[0_12px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-terracotta/10 text-terracotta flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-sm">
                <c.icon size={26} strokeWidth={2} />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-dark mb-3 tracking-tight">{c.title}</h3>
              <p className="font-body text-dark/70 leading-relaxed mb-5">{c.desc}</p>
              <span className="inline-block text-[0.75rem] font-heading font-bold text-teal bg-teal/10 px-3 py-1 rounded-full tracking-tight">{c.highlight}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Sample Work                                                        */
/* ------------------------------------------------------------------ */
function SampleWork() {
  return (
    <Section id="sample" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: text + testimonial */}
          <div>
            <span className="inline-block text-[0.75rem] font-heading font-extrabold tracking-[0.2em] text-terracotta uppercase mb-3">Sample Work</span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-[2.2rem] text-dark tracking-tight mb-4 leading-snug">See My Work — Spring Roofing Guide</h2>
            <p className="font-body text-dark/70 text-lg leading-relaxed mb-8">
              This sample includes a 600-word blog post and 7 Facebook captions. It's already optimized for Phoenix search terms like <em>"Phoenix roof repair cost"</em> and <em>"monsoon leak fixes."</em> Ready to download and review — no email required.
            </p>

            <a
              href="#"
              className="inline-flex items-center gap-2.5 px-7 py-4 font-heading font-bold text-[0.95rem] text-white bg-terracotta rounded-full shadow-xl shadow-terracotta/25 hover:bg-[#b4552e] hover:-translate-y-0.5 transition-all mb-10"
            >
              <Download size={20} />
              Download Free Sample PDF
            </a>

            {/* Testimonial box */}
            <div className="relative bg-cream rounded-3xl p-7 sm:p-8 border border-dark/[0.05] shadow-[0_4px_40px_rgba(0,0,0,0.03)]">
              <Quote size={28} className="text-terracotta/30 mb-3" />
              <blockquote className="font-body text-dark text-lg sm:text-xl leading-relaxed italic mb-5 font-medium">
                "Tim's content got us 3 extra calls in the first week. He actually understands roofing — not just keywords."
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center font-heading font-extrabold text-sm shadow-md shadow-terracotta/20">M</div>
                <div>
                  <div className="font-heading font-bold text-dark text-sm">Mike — Lyons Roofing</div>
                  <div className="text-[0.75rem] text-dark/50 font-body">Verified Phoenix Roofer · 4 Years on Google</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: visual card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-dark/10 ring-1 ring-dark/5">
              <img
                src="/desert-sunset.jpg"
                alt="Phoenix desert sunset"
                className="w-full h-[420px] lg:h-[520px] object-cover hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-dark/10" />
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl shadow-black/10 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full bg-teal animate-pulse" />
                    <span className="text-[0.7rem] font-heading font-extrabold tracking-widest text-teal uppercase">Live Example</span>
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-dark mb-2 tracking-tight">Spring Roofing Guide — Sample Blog</h3>
                  <p className="font-body text-sm text-dark/70 mb-4 leading-relaxed">A 600-word guide on pre-monsoon roof inspections, optimized for Phoenix homeowners searching "roof repair before monsoon."</p>
                  <div className="flex items-center gap-4 text-[0.8rem] font-body text-dark/60">
                    <span className="flex items-center gap-1"><FileText size={14} /> 600 words</span>
                    <span className="flex items-center gap-1"><Zap size={14} /> 6 keywords</span>
                    <span className="flex items-center gap-1"><Check size={14} /> Ready to post</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */
function About() {
  return (
    <Section id="about" className="py-24 bg-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-terracotta/10 rounded-3xl -z-10" />
            <img
              src="/hero-roof.jpg"
              alt="Roofing in Phoenix"
              className="w-full h-[420px] lg:h-[480px] object-cover rounded-3xl shadow-2xl shadow-dark/10 ring-1 ring-dark/5"
            />
            <div className="absolute -bottom-7 -right-4 lg:-right-8 bg-white rounded-2xl shadow-2xl shadow-black/10 p-6 max-w-[260px] ring-1 ring-dark/5">
              <div className="font-heading font-extrabold text-3xl text-terracotta mb-1">3</div>
              <div className="font-body text-dark/80 text-sm leading-snug font-medium">Clients per month. Full attention. Better results.</div>
              <div className="mt-3 h-1.5 w-full bg-cream rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-terracotta rounded-full" />
              </div>
            </div>
          </div>

          <div>
            <span className="inline-block text-[0.75rem] font-heading font-extrabold tracking-[0.2em] text-terracotta uppercase mb-3">About Me</span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-[2.2rem] text-dark tracking-tight mb-6 leading-snug">Hi, I'm Tim.</h2>
            <div className="font-body text-dark/70 text-lg leading-relaxed space-y-5">
              <p>
                I'm based right here in Arizona. I use AI tools to write high-quality, local content fast and affordably — so you get great work without the high agency price tag.
              </p>
              <p>
                To make sure I over-deliver for every client, I only take on <strong className="text-dark font-semibold">3 clients per month</strong>. That means you get my full attention and content that actually brings results — not a template someone else already used.
              </p>
              <p>
                I don't sell "packages." I sell phone calls. And I only charge when you know exactly what you're getting.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Based in Arizona', 'Roofing-Specific', 'AI-Enhanced Speed', '3-Client Limit'].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-white rounded-full text-[0.8rem] font-heading font-bold text-dark shadow-sm shadow-dark/5 border border-dark/[0.05]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */
function Pricing() {
  return (
    <Section id="pricing" className="py-24 bg-dark relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-[0.75rem] font-heading font-extrabold tracking-[0.2em] text-terracotta uppercase mb-3">Pricing</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4 text-balance">Choose Your Package — No Commitment</h2>
          <p className="font-body text-white/60 text-lg leading-relaxed">One time. One month. Either way, you know exactly what you're getting. No hidden fees, no surprises.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-start">
          {/* Highlighted Portfolio Builder */}
          <div className="relative bg-gradient-to-b from-[#C8653A] to-[#a84f2f] rounded-[2rem] p-8 sm:p-10 shadow-2xl shadow-terracotta/20 ring-2 ring-terracotta/40 transform md:-translate-y-3">
            <div className="absolute -top-3 left-8 px-4 py-1 bg-white text-terracotta font-heading font-extrabold text-[0.75rem] rounded-full shadow-lg tracking-wide">LIMITED SPOTS</div>
            <h3 className="font-heading font-extrabold text-2xl text-white mb-2 tracking-tight">Portfolio Builder Special</h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-heading font-extrabold text-5xl text-white tracking-tighter">$97</span>
              <span className="font-body text-white/80 text-lg">one-time</span>
            </div>
            <p className="font-body text-white/80 text-sm mb-6">Includes 4 SEO blog posts + 7 social captions. Perfect for seeing results before committing.</p>
            <ul className="space-y-3 mb-8">
              {[
                '4 long-form SEO blog posts',
                '7 ready-to-post Facebook captions',
                'Optimized for Phoenix search terms',
                'Delivered within 5 business days',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-white/95 text-sm leading-snug">
                  <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center"><Check size={12} className="text-white" /></span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="mailto:desertreachcontent@gmail.com"
              className="block text-center w-full py-4 bg-white text-terracotta font-heading font-extrabold text-[1.05rem] rounded-2xl shadow-xl hover:bg-cream hover:-translate-y-0.5 transition-all"
            >
              Email Me to Book
            </a>
          </div>

          {/* Monthly retainer */}
          <div className="bg-white/5 backdrop-blur-sm rounded-[2rem] p-8 sm:p-10 border border-white/10 shadow-xl shadow-black/10">
            <h3 className="font-heading font-extrabold text-2xl text-white mb-2 tracking-tight">Monthly Retainer</h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-heading font-extrabold text-5xl text-white tracking-tighter">$497</span>
              <span className="font-body text-white/60 text-lg">/month</span>
            </div>
            <p className="font-body text-white/60 text-sm mb-6">Ongoing weekly content with a monthly strategy call to keep leads flowing.</p>
            <ul className="space-y-3 mb-8">
              {[
                '4 SEO blogs + 7 captions every week',
                'Monthly 30-min strategy call',
                'Priority turnaround (3 days)',
                'Continuous keyword optimization',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-white/95 text-sm leading-snug">
                  <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-teal/20 flex items-center justify-center"><Check size={12} className="text-teal" /></span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="mailto:desertreachcontent@gmail.com"
              className="block text-center w-full py-4 bg-teal text-white font-heading font-extrabold text-[1.05rem] rounded-2xl shadow-xl shadow-teal/20 hover:bg-[#238c7f] hover:-translate-y-0.5 transition-all"
            >
              Email Me to Book
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact / Footer                                                   */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="bg-cream border-t border-dark/[0.06]">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2.5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-terracotta text-white flex items-center justify-center shadow-lg shadow-terracotta/20">
            <Mountain size={22} strokeWidth={2.2} />
          </div>
          <div className="leading-none text-left">
            <div className="font-heading font-extrabold text-xl text-dark tracking-tight">Desert Reach</div>
            <div className="text-[0.7rem] font-body font-medium text-terracotta tracking-wide uppercase">Content</div>
          </div>
        </div>

        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-dark tracking-tight mb-3 max-w-2xl mx-auto">Ready to Get More Calls?</h2>
        <p className="font-body text-dark/60 text-lg mb-8">No phone calls — just email me and I'll reply within 2 hours.</p>

        <a
          href="mailto:desertreachcontent@gmail.com"
          className="inline-flex items-center gap-3 px-10 py-5 bg-terracotta text-white font-heading font-extrabold text-xl rounded-2xl shadow-2xl shadow-terracotta/25 hover:bg-[#b4552e] hover:-translate-y-1 transition-all mb-3"
        >
          <Mail size={24} />
          Email Me to Book
        </a>
        <p className="font-body text-dark/40 text-sm">No phone calls — just email me and I'll reply within 2 hours.</p>

        <div className="mt-16 pt-8 border-t border-dark/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.8rem] font-body text-dark/40">
          <span>© 2026 Desert Reach Content. Built for Phoenix Roofers.</span>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-terracotta transition-colors">Services</a>
            <a href="#sample" className="hover:text-terracotta transition-colors">Sample</a>
            <a href="#pricing" className="hover:text-terracotta transition-colors">Pricing</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Main App                                                           */
/* ------------------------------------------------------------------ */
export default function App() {
  return (
    <div className="min-h-screen bg-cream text-dark font-body antialiased selection:bg-terracotta/15">
      <Header />
      <main>
        <Hero />
        <Services />
        <SampleWork />
        <About />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
