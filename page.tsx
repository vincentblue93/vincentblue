'use client';

import { motion } from 'framer-motion';

const songs = [
  { title: "I'm not cold", note: 'A song waiting at the door, pretending it is fine.' },
  { title: 'Break the Loop', note: 'For the days that keep repeating, and the small wish to escape them.' },
  { title: 'Jane', note: 'A letter to a future that has not arrived yet.' },
  { title: 'Wonderland', note: 'A blue map for those who keep getting lost inside dreams.' },
];

const diary = [
  { date: '2026.06.01', text: 'Today felt almost the same again. I thought something would change, but I found myself standing in the same place.' },
  { date: '2026.05.30', text: 'There are nights when the room feels bigger than the world outside. I write because I do not know where else to put the noise.' },
  { date: '2026.05.26', text: 'Some dreams do not disappear. They just sit quietly by the window and wait for me to look back.' },
];

const journal = [
  'a guitar by the window',
  'a room painted in midnight blue',
  'old lyrics inside a coat pocket',
  'a small light that refuses to go out',
  'somewhere between dreams and real life',
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-14">
      <p className="text-[10px] uppercase tracking-[0.45em] text-[#d9cda8]/50 mb-4 font-sans">{eyebrow}</p>
      <h2 className="text-4xl md:text-6xl leading-none tracking-tight text-[#f4efe6]">{title}</h2>
    </div>
  );
}

export default function VincentBlueHomepage() {
  return (
    <div className="min-h-screen bg-[#05070d] text-[#f4efe6] overflow-hidden relative font-serif">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,#243a78_0%,#0a1022_34%,#05070d_72%)]" />
      <div className="fixed inset-0 opacity-[0.16] bg-[url('https://images.unsplash.com/photo-1515405295579-ba7b45403062?q=80&w=2200&auto=format&fit=crop')] bg-cover mix-blend-screen" />
      <div className="fixed inset-0 opacity-[0.08] bg-[linear-gradient(115deg,transparent_0%,#fff_48%,transparent_52%)]" />

      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 36 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[#fff7d8]"
            style={{
              width: i % 5 === 0 ? 3 : 1.5,
              height: i % 5 === 0 ? 3 : 1.5,
              left: `${(i * 29) % 100}%`,
              top: `${(i * 47) % 100}%`,
              opacity: i % 4 === 0 ? 0.75 : 0.38,
            }}
            animate={{ opacity: [0.15, 0.85, 0.15], y: [0, -8, 0] }}
            transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.12 }}
          />
        ))}
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 text-[10px] uppercase tracking-[0.28em] font-sans bg-[#05070d]/20 backdrop-blur-sm">
        <a href="#home" className="text-[#f4efe6]">Vincent Blue</a>
        <nav className="hidden md:flex gap-8 text-[#f4efe6]/60">
          <a href="#diary" className="hover:text-[#f4efe6] transition">Diary</a>
          <a href="#sound" className="hover:text-[#f4efe6] transition">Sound</a>
          <a href="#film" className="hover:text-[#f4efe6] transition">Film</a>
          <a href="#journal" className="hover:text-[#f4efe6] transition">Journal</a>
        </nav>
      </header>

      <main className="relative z-10">
        <section id="home" className="min-h-screen flex items-center justify-center px-6 text-center relative">
          <motion.div className="absolute top-[18%] left-[12%] w-72 h-72 rounded-full bg-[#2c55aa] blur-3xl opacity-25" animate={{ scale: [1, 1.18, 1], x: [0, 24, 0] }} transition={{ duration: 12, repeat: Infinity }} />
          <motion.div className="absolute bottom-[14%] right-[10%] w-96 h-96 rounded-full bg-[#6d55a8] blur-3xl opacity-20" animate={{ scale: [1, 1.12, 1], y: [0, -20, 0] }} transition={{ duration: 14, repeat: Infinity }} />
          <div className="max-w-6xl">
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="uppercase tracking-[0.5em] text-[10px] md:text-xs opacity-55 mb-7 font-sans">Somewhere Between Dreams And Real Life</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.15 }} className="text-5xl md:text-8xl lg:text-9xl leading-[0.86] tracking-tight">Vincent<br />Blue</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.35 }} className="mt-9 max-w-xl mx-auto text-sm md:text-base leading-8 text-[#f4efe6]/65 font-sans">A quiet world of songs, midnight rooms, forgotten dreams, and small lights by the window.</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.6 }} className="mt-12 flex justify-center gap-4 font-sans">
              <a href="#sound" className="px-8 py-3 border border-[#f4efe6]/30 rounded-full text-xs uppercase tracking-[0.25em] hover:bg-[#f4efe6] hover:text-[#081020] transition duration-500">Listen</a>
              <a href="#diary" className="px-8 py-3 bg-[#f4efe6]/10 rounded-full text-xs uppercase tracking-[0.25em] hover:bg-[#f4efe6]/20 transition duration-500">Read</a>
            </motion.div>
          </div>
        </section>

        <section id="diary" className="px-6 md:px-16 py-28 md:py-40"><div className="max-w-5xl mx-auto"><SectionTitle eyebrow="Private Notes" title="Diary" /><div className="grid gap-5">{diary.map((item) => (<article key={item.date} className="border border-[#f4efe6]/10 rounded-3xl p-7 md:p-9 bg-[#f4efe6]/[0.035] backdrop-blur-sm"><p className="text-xs tracking-[0.25em] uppercase text-[#d9cda8]/50 mb-5 font-sans">{item.date}</p><p className="text-xl md:text-2xl leading-9 text-[#f4efe6]/85">{item.text}</p></article>))}</div></div></section>

        <section id="sound" className="px-6 md:px-16 py-28 md:py-40 relative"><div className="max-w-6xl mx-auto"><SectionTitle eyebrow="Constellation" title="Sound" /><div className="grid md:grid-cols-2 gap-6">{songs.map((song, index) => (<motion.article key={song.title} whileHover={{ y: -6 }} className="relative min-h-64 rounded-[2rem] border border-[#f4efe6]/10 p-8 bg-[#0a1022]/55 overflow-hidden"><div className="absolute right-8 top-8 text-3xl text-[#fff4bd]">✦</div><p className="text-[10px] uppercase tracking-[0.35em] text-[#d9cda8]/45 font-sans">Track 0{index + 1}</p><h3 className="mt-12 text-3xl md:text-4xl">{song.title}</h3><p className="mt-6 text-sm leading-7 text-[#f4efe6]/58 font-sans max-w-md">{song.note}</p></motion.article>))}</div></div></section>

        <section id="film" className="px-6 md:px-16 py-28 md:py-40"><div className="max-w-6xl mx-auto"><SectionTitle eyebrow="Moving Images" title="Film" /><div className="aspect-[16/9] rounded-[2.5rem] border border-[#f4efe6]/10 bg-[#f4efe6]/[0.04] overflow-hidden relative flex items-center justify-center"><div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#334d8d_0%,transparent_58%)] opacity-40" /><div className="relative text-center"><p className="text-[10px] uppercase tracking-[0.45em] text-[#d9cda8]/55 font-sans mb-6">Film Archive</p><h3 className="text-3xl md:text-6xl">A window for videos</h3><p className="mt-6 text-sm text-[#f4efe6]/55 font-sans">Music videos, live clips, and visual fragments will live here.</p></div></div></div></section>

        <section id="journal" className="px-6 md:px-16 py-28 md:py-40"><div className="max-w-5xl mx-auto"><SectionTitle eyebrow="Fragments" title="Journal" /><div className="columns-1 md:columns-2 gap-5 space-y-5">{journal.map((item) => (<div key={item} className="break-inside-avoid rounded-[2rem] border border-[#f4efe6]/10 bg-[#f4efe6]/[0.035] p-8 min-h-44 flex items-end"><p className="text-2xl md:text-3xl leading-tight text-[#f4efe6]/80">{item}</p></div>))}</div></div></section>

        <section id="observatory" className="min-h-screen px-6 md:px-16 py-28 md:py-40 flex items-center"><div className="max-w-6xl mx-auto w-full"><SectionTitle eyebrow="Observatory" title="Stars with stories" /><div className="relative h-[520px] rounded-[2.5rem] border border-[#f4efe6]/10 bg-[#05070d]/45 overflow-hidden">{songs.map((song, index) => (<div key={song.title} className="absolute group cursor-pointer" style={{ left: ['15%', '58%', '33%', '74%'][index], top: ['24%', '18%', '62%', '70%'][index] }}><div className="text-[#fff3bb] text-3xl group-hover:scale-125 transition">✦</div><div className="mt-3 opacity-70 group-hover:opacity-100 transition w-56"><h4 className="text-xl">{song.title}</h4><p className="mt-2 text-xs leading-5 text-[#f4efe6]/50 font-sans">{song.note}</p></div></div>))}</div></div></section>

        <section id="window" className="min-h-screen flex items-center justify-center px-6 py-28 text-center"><div className="max-w-3xl"><div className="mx-auto mb-12 w-56 h-72 rounded-t-full border border-[#f4efe6]/20 bg-[#f4efe6]/[0.03] relative overflow-hidden"><div className="absolute inset-6 rounded-t-full border border-[#f4efe6]/10" /><div className="absolute top-20 left-1/2 w-px h-40 bg-[#f4efe6]/10" /><div className="absolute top-40 left-8 right-8 h-px bg-[#f4efe6]/10" /><div className="absolute top-16 left-16 text-[#fff3bb]">✦</div><div className="absolute bottom-20 right-16 text-[#fff3bb]/70">✦</div></div><p className="text-[10px] uppercase tracking-[0.5em] text-[#d9cda8]/50 mb-6 font-sans">Thank you for visiting</p><h2 className="text-4xl md:text-7xl leading-none">See you somewhere between dreams and real life.</h2><p className="mt-8 text-sm text-[#f4efe6]/50 font-sans">Vincent Blue</p></div></section>
      </main>
    </div>
  );
}
