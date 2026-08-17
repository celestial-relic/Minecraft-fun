'use client';

import { motion } from 'framer-motion';
import MinecraftBg from './MinecraftBg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

interface Skill {
  name: string;
  level: number;
  enchant: string;
}

const SKILLS: Skill[] = [
  { name: 'React', level: 92, enchant: 'Sharpness V' },
  { name: 'TypeScript', level: 88, enchant: 'Protection IV' },
  { name: 'Next.js', level: 85, enchant: 'Efficiency V' },
  { name: 'Node.js', level: 80, enchant: 'Unbreaking III' },
  { name: 'Python', level: 75, enchant: 'Power IV' },
  { name: 'Three.js', level: 70, enchant: 'Flame I' },
];

interface Education {
  degree: string;
  school: string;
  period: string;
  detail: string;
}

const EDUCATION: Education[] = [
  {
    degree: 'B.Tech in Computer Science',
    school: 'National Institute of Technology',
    period: '2015 — 2019',
    detail: 'Specialized in distributed systems and computer graphics. Built a ray tracer and a mini OS as capstone projects.',
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      variants={fadeUp}
      className="text-3xl md:text-4xl font-bold mc-text-shadow mb-8 text-center"
      style={{ fontFamily: "'Minecraft', monospace" }}
    >
      {children}
    </motion.h2>
  );
}

export default function ScrollSections() {
  return (
    <div className="relative" style={{ background: '#0a0a1a' }}>
      {/* Animated Minecraft 3D background */}
      <MinecraftBg />


      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mc-panel-dark max-w-2xl w-full p-8 md:p-12 text-center"
          style={{ borderRadius: 0 }}
        >
          <SectionTitle>About Me</SectionTitle>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-sm md:text-base leading-relaxed text-gray-300 mc-text-shadow-sm"
            style={{ fontFamily: "'Minecraft', monospace" }}
          >
            Hey — I&apos;m Sahil. I build things for the web with the same obsession a Minecraft player brings to their survival world.
            From pixel-perfect UIs to backend architectures, I care about craft. I write clean TypeScript, ship fast React apps,
            and spend too much time tweaking animations until they feel right. When I&apos;m not coding, I&apos;m probably exploring
            new biomes or watching anime. Let&apos;s build something together.
          </motion.p>
        </motion.div>
      </section>

      {/* ═══════════ SKILLS ═══════════ */}
      <section id="skills" className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mc-panel-dark max-w-2xl w-full p-8 md:p-12"
        >
          <SectionTitle>Skills</SectionTitle>
          <div className="flex flex-col gap-5">
            {SKILLS.map((s) => (
              <motion.div key={s.name} variants={fadeUp} transition={{ duration: 0.4 }}>
                <div className="flex justify-between items-baseline mb-1">
                  <span
                    className="text-sm mc-text-shadow-sm"
                    style={{ fontFamily: "'Minecraft', monospace", color: '#FFAA00' }}
                  >
                    {s.name}
                  </span>
                  <span
                    className="text-[10px] italic text-blue-300 mc-text-shadow-sm"
                    style={{ fontFamily: "'Minecraft', monospace" }}
                  >
                    {s.enchant}
                  </span>
                </div>
                <div
                  className="w-full h-4 relative"
                  style={{
                    background: '#1a1a1a',
                    border: '2px solid',
                    borderColor: '#555 #1a1a1a #1a1a1a #555',
                  }}
                >
                  <motion.div
                    className="h-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{
                      background: 'linear-gradient(180deg, #80EF80 0%, #4CAF50 40%, #2E7D32 100%)',
                      boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
                    }}
                  />
                  <span
                    className="absolute right-1 top-1/2 -translate-y-1/2 text-[9px] mc-text-shadow"
                    style={{ fontFamily: "'Minecraft', monospace" }}
                  >
                    {s.level}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ═══════════ EDUCATION ═══════════ */}
      <section id="education" className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl w-full flex flex-col gap-6"
        >
          <SectionTitle>Education</SectionTitle>
          {EDUCATION.map((ed, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="p-6"
              style={{
                background: 'linear-gradient(180deg, rgba(74,21,21,0.85) 0%, rgba(45,10,10,0.85) 100%)',
                border: '3px solid',
                borderColor: '#6b2020 #1a0505 #1a0505 #6b2020',
                imageRendering: 'pixelated',
              }}
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-2">
                <h3
                  className="text-sm font-bold mc-text-shadow"
                  style={{ fontFamily: "'Minecraft', monospace", color: '#FF5555' }}
                >
                  {ed.degree}
                </h3>
                <span
                  className="text-[10px] text-red-300/60 mc-text-shadow-sm"
                  style={{ fontFamily: "'Minecraft', monospace" }}
                >
                  {ed.period}
                </span>
              </div>
              <p
                className="text-xs text-red-400/80 mb-2 mc-text-shadow-sm"
                style={{ fontFamily: "'Minecraft', monospace" }}
              >
                {ed.school}
              </p>
              <p
                className="text-xs leading-relaxed text-red-200/70 mc-text-shadow-sm"
                style={{ fontFamily: "'Minecraft', monospace" }}
              >
                {ed.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section id="contact" className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* End portal particles */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                background: `hsl(${270 + Math.random() * 40}, 70%, ${50 + Math.random() * 30}%)`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `particleFloat ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: 0.5,
              }}
            />
          ))}
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 max-w-xl w-full text-center flex flex-col items-center gap-8"
        >
          <SectionTitle>Contact</SectionTitle>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-sm text-purple-300/80 mc-text-shadow-sm"
            style={{ fontFamily: "'Minecraft', monospace" }}
          >
            Throw an Ender Pearl my way — let&apos;s connect.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mc-button text-center"
            >
              ⚙️ GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sahil-vishwakarma-185b052b2"
              target="_blank"
              rel="noopener noreferrer"
              className="mc-button text-center"
            >
              🔗 LinkedIn
            </a>
            <a
              href="mailto:hello@example.com"
              className="mc-button text-center"
            >
              ✉️ Email
            </a>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
