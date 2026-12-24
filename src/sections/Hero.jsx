import { useMediaQuery } from 'react-responsive';
import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

const stages = [
  ['01', 'Software delivery', 'Development & deployment', 'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16'],
  ['02', 'Business development', 'Estimates & proposals', 'M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4'],
  ['03', 'Client discovery', 'Goals & requirements', 'M3 4h18v13H9l-5 4v-4H3z M8 9h8 M8 13h5'],
];

const roles = ['Full-Stack Development', 'Business Development', 'Client Interaction'];

function Role({ progress }) {
  const [active, setActive] = useState(() => Math.round(progress.get() * 2));
  useMotionValueEvent(progress, 'change', value => setActive(Math.round(value * 2)));
  return (
    <div className="role-window">
      <span aria-hidden="true" className="hidden motion-reduce:block">IT &amp; Business Development</span>
      <span className="sr-only">Full-stack development, business development and client interaction</span>
      <motion.div aria-hidden="true" className="role-reel" animate={{ y: -100 * active + '%' }} transition={{ duration: 0.22, ease: 'easeOut' }}>
        {roles.map(role => <div key={role}>{role}</div>)}
      </motion.div>
    </div>
  );
}

function pointerPosition(event) {
  const box = event.currentTarget.getBoundingClientRect();
  return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height];
}

function light(event) {
  if (event.pointerType !== 'mouse') return;
  const [x, y] = pointerPosition(event);
  const style = event.currentTarget.style;
  style.setProperty('--light-x', x * 100 + '%');
  style.setProperty('--light-y', y * 100 + '%');
  style.setProperty('--drift-x', (x - .5) * 24 + 'px');
  style.setProperty('--drift-y', (y - .5) * 18 + 'px');
}

function attract(event) {
  if (event.pointerType !== 'mouse') return;
  const [x, y] = pointerPosition(event);
  const el = event.currentTarget;
  if (el.matches('a')) {
    el.style.setProperty('--pull', (x - .5) * 14 + 'px ' + (y - .5) * 9 + 'px');
  } else {
    const pitch = (.5 - y) * 12;
    const yaw = (x - .5) * 16;
    el.style.setProperty('--tilt-axis', [pitch, yaw, 0, Math.hypot(pitch, yaw) + 'deg'].join(' '));
  }
}

function Stage({ stage, index, progress }) {
  const [number, title, subtitle, icon] = stage;
  const focus = useTransform(progress, value => Math.max(0, 1 - Math.abs(value * 2 - index)));
  const z = useTransform(focus, [0, 1], [-115, 96]);
  const rotateY = useTransform(focus, [0, 1], [-30, 0]);
  const rotateX = useTransform(focus, [0, 1], [5, 0]);
  const x = useTransform(focus, [0, 1], ['5%', '-3%']);
  const y = useTransform(progress, [0, 0.5, 1], ['0%', (index - 1) * 6 + '%', '0%']);
  const opacity = useTransform(focus, [0, 1], [0.76, 1]);
  return (
    <motion.div className="process-layer" onPointerMove={attract} style={{ transformPerspective: 1050, x, y, z, rotateY, rotateX, opacity }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d={icon} />
      </svg>
      <div><strong>{title}</strong><span>{subtitle}</span></div>
      <small>{number}</small>
    </motion.div>
  );
}

export default function Hero() {
  const track = useRef(null);
  const pinned = useMediaQuery({
    query: '(min-width: 900px) and (min-height: 520px), (max-width: 480px) and (min-height: 780px)',
  });
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ['start start', pinned ? 'end end' : 'end 36%'],
  });
  // Hold each card face-on between the two depth transitions.
  const progress = useTransform(scrollYProgress, value => {
    const step = value < 0.5 ? 0 : 1;
    const t = Math.max(0, Math.min(1, (value * 2 - step - 0.14) / 0.72));
    return (step + t * t * (3 - 2 * t)) / 2;
  });
  const fracture = useTransform(progress, [0, 0.26, 0.52, 0.76, 1], [0, 1, 0, 0.8, 0]);
  const gap = useTransform(fracture, [0, 1], ['0em', '0.028em']);
  const angle = useTransform(fracture, [0, 1], ['0deg', '14deg']);
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section id="home" ref={track}>
      <div className="intro c-space" onPointerMove={light}>
        <div className="hero-sky" aria-hidden="true">
          {Array.from({ length: 80 }, (_, i) => (
            <i key={i} style={{
              left: ((i * 61.8034) % 100) + '%',
              top: ((i * i * 13.27 + i * 19.3) % 100) + '%',
              opacity: .18 + (i % 5) * .11,
            }} />
          ))}
        </div>
        <div className="relative z-10">
          <Role progress={progress} />
          <motion.h1 style={{ '--split': gap, '--tilt': angle }} className="fractured-name font-bold tracking-tight mt-4" aria-label="Kiranjeet Kour">
            <span data-word="Kiranjeet">Kiranjeet</span>{' '}
            <span data-word="Kour">Kour</span>
          </motion.h1>
          <p className="mt-5 text-neutral-300 leading-relaxed text-lg max-w-lg">
            I work across IT sales, business development, and software engineering. I help clients define what they need, contribute to project estimates and proposals, and build and deploy web applications.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <a onPointerMove={attract} className="action primary" href="#projects">Explore my work</a>
            <a onPointerMove={attract} className="action" href="mailto:kiranjeetkour144@gmail.com">Let's work together</a>
          </div>
        </div>
        <div className="process-view" aria-hidden="true">
          <div className="process-stack">
            {stages.map((stage, index) => (
              <Stage key={stage[0]} stage={stage} index={index} progress={progress} />
            ))}
          </div>
          <div className="stage-guide">
            <span>Scroll to explore &darr;</span>
            <div><motion.div style={{ scaleX }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

