import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useAnimation, useInView } from 'framer-motion';

const sectionVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
};

const stats = [
  { label: 'Years Experience', value: 8 }
];

const services = [
  { title: 'Individual Counselling', text: 'Personalized support for emotional resilience', icon: '🧠' },
  { title: 'Anxiety & Stress Management', text: 'Practical strategies to regain calm', icon: '🌿' },
  { title: 'Depression Support', text: 'Compassionate care during hard times', icon: '☀️' },
  { title: 'Child Assessment', text: 'Development-focused psychological evaluation', icon: '🧩' },
  { title: 'Adolescent Counselling', text: 'Guidance through critical growth phases', icon: '🌱' },
  { title: 'Couples Therapy', text: 'Rebuilding trust and connection', icon: '💞' },
  { title: 'Personality Assessment', text: 'Evidence-based self-discovery tools', icon: '🔍' }
];

const education = [
  { title: 'Delhi University', sub: 'B.A English Hons', icon: '📚' },
  { title: 'IGNOU', sub: 'MA English', icon: '🎓' },
  { title: 'Clinical MA Psychology', sub: 'Focus on therapy and research', icon: '🧪' },
  { title: 'Jamia Millia Islamia', sub: 'PG Diploma', icon: '🏫' },
  { title: 'Diploma in Elementary Education', sub: 'Teacher training', icon: '✏️' }
];

const experiences = [
  { role: 'Counselling Psychologist', org: 'Sarvagya Ayush Clinic', dur: '2024 - Present', bullets: ['Individual therapy', 'Personality evaluation', 'Support groups'] },
  { role: 'Intern', org: 'IHBAS', dur: '2023', bullets: ['Clinical observation', 'Report writing', 'Psychometric tests'] },
  { role: 'Intern', org: 'Bhartiya Parivardhan Sanstha', dur: '2022', bullets: ['Child behavior support', 'Family counselling prep'] },
  { role: 'Teacher', org: 'St. Moral Public School', dur: '2021 - 2022', bullets: ['English & SEL curriculum', 'Student mentoring'] },
  { role: 'Self-Employed Psychologist', org: 'Freelance', dur: '2020 - Present', bullets: ['Remote sessions', 'Workshop facilitation'] }
];

const specializations = [
  'Anxiety Disorders', 'Mood Disorders', 'Autism & SLD Assessment', 'Adolescent Issues', 'Relationship Counselling', 'Personality Analysis'
];

const testimonials = [
  { name: 'Aarav', text: 'She helped me manage my anxiety effectively and with so much empathy.' },
  { name: 'Neha', text: 'Very understanding, client-focused and supportive at every step.' },
  { name: 'Rithvik', text: 'Her method is structured, compassionate and effective.' }
];

// fallback image and data safety
const fallbackTestimonials = [
  { name: 'Client', text: 'No testimonials yet. Contact for updates.' }
];
const profileImage = '/Srishti_Photo.jpeg';
const fallbackImage = 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80';

const skills = [
  { name: 'Psychological Assessment', progress: 95 },
  { name: 'Counselling Techniques', progress: 90 },
  { name: 'Communication Skills', progress: 92 },
  { name: 'Teaching Methods', progress: 88 },
  { name: 'Emotional Intelligence', progress: 96 }
];

function AnimatedCounter({ value, label }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        start = value;
        clearInterval(timer);
      }
      setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-sage-700">{count}</div>
      <p className="text-sm uppercase tracking-wide text-slate-600">{label}</p>
    </div>
  );
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handler = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / total) * 100);
    };
    window.addEventListener('scroll', handler);
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return progress;
}

function Section({ children, delay = 0 }) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay } } }}
      className="z-10 relative"
    >
      {children}
    </motion.section>
  );
}

export default function App() {
  const dark = true; // Dark mode forced for the requested design
  const progress = useScrollProgress();

  const apexColor = '#1f2937';
  const secColor = '#374151';

  const visibleTestimonials = testimonials && testimonials.length ? testimonials : fallbackTestimonials;
  const testimonialIndex = useMemo(() => 0, []);

  return (
    <div className="dark-theme bg-slate-950 text-gray-100">
      <div className="fixed inset-x-0 top-0 h-1 bg-gradient-to-r from-sage-500 via-purple-300 to-gold-500" style={{ width: `${progress}%` }} />

      <div className="floating-shape" style={{ width: '170px', height: '170px', background: 'radial-gradient(circle, #a6ceb8, transparent)', top: '70px', left: '20px' }} />
      <div className="floating-shape" style={{ width: '240px', height: '240px', background: 'radial-gradient(circle, #d7c9eb, transparent)', bottom: '80px', right: '40px' }} />
      <div className="floating-shape" style={{ width: '150px', height: '150px', background: 'radial-gradient(circle, #fbe8c8, transparent)', top: '240px', right: '160px' }} />

      <header className="sticky top-0 z-20 backdrop-blur-md bg-slate-900/90 border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <h1 className="font-heading text-xl md:text-2xl text-white">Srishti Kaushik</h1>
          <a href="#contact" className="rounded-full bg-emerald-500 px-4 py-2 text-white text-sm font-medium hover:bg-emerald-600 transition">Book a Session</a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Section>
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="glass rounded-3xl border border-white/65 p-8 shadow-soft backdrop-blur-md"
            >
              <p className="uppercase tracking-widest text-sm text-gold">"Mental health is not a destination, but a process."</p>
              <h2 className="mt-4 font-heading text-4xl md:text-5xl">Srishti Kaushik</h2>
              <p className="mt-1 text-lg text-sage-700 dark:text-slate-100">Counselling Psychologist & Educator</p>
              <p className="mt-4 text-slate-700 dark:text-slate-200 leading-relaxed">Empowering minds, nurturing emotional well-being. I combine therapy, research, and education to help you thrive with care and science.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contact" className="btn-glow inline-flex items-center rounded-full bg-sage-600 px-5 py-2.5 text-white font-medium transition hover:scale-105">Book a Session</a>
                <a href="#" className="btn-glow inline-flex items-center rounded-full border border-sage-400 bg-white/80 px-5 py-2.5 text-sage-800 hover:bg-sage-100 transition">Download Resume</a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="relative glass rounded-3xl border border-white/65 p-4 shadow-soft backdrop-blur-md overflow-hidden flex items-center justify-center" style={{ minHeight: '24rem' }}>
                <img src={profileImage} onError={(e) => { e.currentTarget.src = fallbackImage; }} alt="Srishti Kaushik" className="max-h-[24rem] w-full rounded-2xl object-contain shadow-xl border border-slate-400" />
                <span className="absolute -bottom-4 right-6 rounded-full bg-white px-4 py-2 text-xs font-medium uppercase tracking-wide text-sage-700 shadow">counselling Psychologist</span>
              </div>
              <p className="mt-2 text-xs text-slate-300">Upload the provided image to <code>public/Srishti_Photo.jpeg</code> for exact personal portrait display. (or keep your own and update <code>profileImage</code> path in App.jsx)</p>
            </motion.div>
          </div>
        </Section>

        <Section delay={0.1}>
          <div className="mt-14 rounded-3xl glass border border-white/50 p-8 shadow-soft backdrop-blur-md">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-heading text-3xl text-sage-700 dark:text-white">About Me</h3>
                <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-200">I am a dedicated counselling psychologist with a mission to help individuals find healing and strength. My journey in psychology began with a passion for understanding human behavior and supporting emotional wellbeing. I create trust-filled spaces where every client feels safe and heard.</p>
                <p className="mt-3 italic text-sage-600 dark:text-sage-200">"I believe every mind deserves understanding, not judgment."</p>
              </div>
              <div className="grid gap-4">
                {['Empathy-driven approach', 'Evidence-based therapy', 'Student-focused educator'].map((item) => (
                  <motion.div key={item} whileHover={{ y: -4 }} className="glass rounded-2xl border border-white/40 p-4 shadow-soft backdrop-blur-md">
                    <h4 className="font-medium text-sage-800 dark:text-slate-100">{item}</h4>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-200">{item} designed to help people overcome emotional challenges with warmth and clarity.</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section delay={0.2}>
          <div id="services" className="mt-14">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Services</h3>
                <p className="text-slate-600 dark:text-slate-300">Comprehensive counselling offerings for diverse needs.</p>
              </div>
              <a href="#contact" className="rounded-full bg-sage-600 px-5 py-2.5 text-white hover:bg-sage-700 transition">Book Session</a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <motion.div key={service.title} whileHover={{ scale: 1.03 }} className="glass rounded-2xl border border-white/40 p-5 shadow-soft backdrop-blur-md">
                  <div className="text-3xl">{service.icon}</div>
                  <h4 className="mt-3 font-semibold text-sage-800 dark:text-slate-50">{service.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-200">{service.text}</p>
                  <button className="mt-4 inline-flex items-center text-sm font-medium text-sage-600 dark:text-sage-200 hover:text-sage-700">Learn More →</button>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.3}>
          <div id="experience" className="mt-14">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Experience</h3>
            <div className="mt-6 border-l-2 border-sage-300 dark:border-slate-700 pl-6">
              {experiences.map((exp, index) => (
                <motion.div key={exp.role} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="mb-8 relative pl-6">
                  <span className="absolute left-[-12px] top-2 h-4 w-4 rounded-full bg-sage-500 dark:bg-sage-400" />
                  <div className="rounded-2xl glass border border-white/50 p-4 shadow-soft backdrop-blur-md">
                    <p className="text-sm uppercase tracking-wider text-sage-500 dark:text-sage-300">{exp.dur}</p>
                    <h4 className="text-xl font-semibold text-sage-800 dark:text-slate-100">{exp.role}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{exp.org}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-600 dark:text-slate-300">
                      {exp.bullets.map((p) => (<li key={p}>{p}</li>))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.4}>
          <div id="education" className="mt-14">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Education</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {education.map((edu) => (
                <motion.div whileHover={{ y: -5 }} key={edu.title} className="glass rounded-2xl border border-white/45 p-5 shadow-soft backdrop-blur-md">
                  <div className="text-2xl">{edu.icon}</div>
                  <h4 className="mt-2 font-semibold text-sage-800 dark:text-slate-100">{edu.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{edu.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.5}>
          <div id="skills" className="mt-14 rounded-3xl glass border border-white/45 p-6 shadow-soft backdrop-blur-md">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Skills</h3>
            <div className="mt-5 space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-sage-800 dark:text-slate-100">{skill.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-300">{skill.progress}%</p>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                    <motion.div className="h-2 rounded-full bg-gradient-to-r from-sage-500 to-purple-300" initial={{ width: 0 }} whileInView={{ width: `${skill.progress}%` }} transition={{ duration: 1.1 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.6}>
          <div id="specialization" className="mt-14">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Specialization</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {specializations.map((spec) => (
                <motion.div key={spec} whileHover={{ scale: 1.02 }} className="glass rounded-2xl border border-white/50 p-5 shadow-soft backdrop-blur-md">
                  <p className="text-2xl">✨</p>
                  <h4 className="mt-2 font-medium text-sage-800 dark:text-slate-100">{spec}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Transforming challenges into growth with evidence-based care.</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.7}>
          <div id="achievements" className="mt-14 rounded-3xl glass border border-white/45 p-8 shadow-soft backdrop-blur-md">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Achievements</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {stats.map((item) => <AnimatedCounter key={item.label} value={item.value} label={item.label} />)}
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {['Top 20 Academic Rank Holder', 'CxCa CON 2024 Participation', 'CTET Qualified (Paper 1 & 2)'].map((item) => (
                <motion.div whileHover={{ y: -3 }} key={item} className="glass rounded-xl border p-3 text-sm font-medium text-sage-800 dark:text-slate-100">
                  🏅 {item}
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.8}>
          <div id="testimonials" className="mt-14 rounded-3xl glass border border-white/45 p-8 shadow-soft backdrop-blur-md">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Testimonials</h3>
            <div className="mt-5">
              <AnimatePresence mode="wait">
                <motion.div key={testimonialIndex} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5 }}>
                  <blockquote className="rounded-2xl bg-white/70 p-5 text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    "{visibleTestimonials[0].text}"
                    <p className="mt-3 text-right font-medium text-sage-600 dark:text-sage-300">- {visibleTestimonials[0].name}</p>
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-4 flex gap-3">
              {visibleTestimonials.map((t, idx) => (
                <button key={t.name || idx} className="h-2 w-2 rounded-full bg-sage-500" />
              ))}
            </div>
          </div>
        </Section>

        <Section delay={0.9}>
          <div id="contact" className="mt-14 rounded-3xl glass border border-white/45 p-8 shadow-soft backdrop-blur-md">
            <h3 className="font-heading text-3xl text-sage-700 dark:text-white">Contact</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Feel free to reach out. Your mental health matters.</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <p className="font-semibold">Phone</p>
                <p>9911858070</p>
                <p className="font-semibold">Email</p>
                <p>srishtikaushik2610@gmail.com</p>
                <p className="font-semibold">Map</p>
                <div className="h-48 w-full rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">Google Map placeholder</div>
              </div>
              <form className="space-y-4">
                <input type="text" placeholder="Name" className="w-full rounded-xl border px-4 py-3" />
                <input type="email" placeholder="Email" className="w-full rounded-xl border px-4 py-3" />
                <textarea placeholder="Message" rows="4" className="w-full rounded-xl border px-4 py-3" />
                <button type="submit" className="w-full rounded-full bg-sage-600 px-4 py-3 text-white">Send Message</button>
              </form>
            </div>
          </div>
        </Section>
      </main>

      <footer className="bg-white/70 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-700">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Srishti Kaushik · Counselling Psychology</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-sage-700">LinkedIn</a>
            <a href="mailto:srishtikaushik2610@gmail.com" className="hover:text-sage-700">Email</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
