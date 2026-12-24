import { useState } from 'react';

const email = 'kiranjeetkour144@gmail.com';
const skills = [
  ['Client interaction', 'Requirements analysis, project estimates, proposals'],
  ['Frontend', 'React, Next.js, TypeScript'],
  ['Backend', 'Node.js, Express.js, MongoDB, PostgreSQL'],
  ['AI & deployment', 'Python, machine learning, Docker, Git, cloud deployment'],
];

export default function About() {
  const [feedback, setFeedback] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Email copied');
    } catch {
      setFeedback('Select the address above to copy it manually.');
    }
  }

  return (
    <section id="about" aria-labelledby="about-title" className="c-space my-24 text-neutral-300">
      <h2 id="about-title" className="head-text mb-8">About me</h2>
      <div className="about-profile">
        <img src="/assets/about1.jpg" alt="Illustrated portrait of Kiranjeet Kour"
          className="w-full max-w-[270px] aspect-square object-cover rounded-2xl justify-self-center" />
        <div className="min-w-0">
          <p className="text-purple-300 font-semibold tracking-wide">Kiranjeet Kour</p>
          <h3 className="mt-2 text-white text-2xl sm:text-3xl font-bold tracking-tight">
            From client conversations to working software
          </h3>
          <div className="mt-4 leading-7 space-y-3 max-w-3xl">
            <p>In business development, I worked with clients to understand what they needed. I then helped developers define the scope, estimate costs and prepare proposals.</p>
            <p>As a developer, I maintain a placement portal where <strong className="text-purple-200">6,000+ students</strong> can check eligibility and register for recruitment drives. I also built InfoCascade so students can find campus notices in one place.</p>
          </div>
          <div className="flex items-center flex-wrap gap-x-5 gap-y-3 mt-6">
            <a href="/assets/Resume.pdf" download className="action primary">Download resume &darr;</a>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <a href={'mailto:' + email} className="text-sm hover:underline break-all">{email}</a>
                <button type="button" aria-label="Copy email address" onClick={copyEmail}
                  className="rounded-lg p-2 hover:bg-white/10 focus-visible:outline-purple-300">
                  <img src={feedback === 'Email copied' ? '/assets/tick.svg' : '/assets/copy.svg'} alt="" width="18" height="18" />
                </button>
              </div>
              <span role="status" className="text-sm text-purple-200">{feedback}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-5 mt-5">
        <div id="skills" className="about-panel">
          <h3>Skills</h3>
          <dl className="divide-y divide-white/10">
            {skills.map(([label, details]) => (
              <div key={label} className="grid sm:grid-cols-[145px_1fr] gap-1 sm:gap-4 py-3 last:pb-0">
                <dt className="font-semibold text-purple-200">{label}</dt>
                <dd>{details}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-panel">
          <h3>Education</h3>
          <ol className="ml-1 mt-5 border-l border-purple-400/30 space-y-6">
            <li>
              <span>2024 &ndash; 2027</span>
              <h4>B.Tech in Computer Science</h4>
              <p>Guru Nanak Dev Engineering College</p>
            </li>
            <li>
              <span>2021 &ndash; 2024</span>
              <h4>Diploma in Computer Engineering</h4>
              <p>Government Polytechnic for Women, Jammu</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
