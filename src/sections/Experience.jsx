import React from 'react';
import { workExperiences } from '../constants/index.js';

const WorkExperience = () => {
  return (
    <section className="c-space my-20" id="work">
      <div className="w-full text-white-600">
        <h2 className="head-text">Work experience</h2>

        <div className="mt-12 flex flex-col gap-6 max-w-4xl mx-auto">
          {[...workExperiences].sort((a, b) => Number(b.duration.includes("Present")) - Number(a.duration.includes("Present"))).map((item) => (
            <div
              key={item.id}
              className="group border border-white/5 bg-black-200/40 backdrop-blur-md p-6 rounded-2xl overflow-hidden transition-colors duration-300 hover:border-purple-500/40 hover:bg-purple-500/5 flex sm:flex-row flex-col gap-5 items-start">
              
              <div className="flex flex-row sm:flex-col justify-start items-center gap-4">
                <div className="rounded-2xl w-16 h-16 p-2 bg-black-600 border border-white/5 shadow-inner transition-all duration-300 group-hover:scale-105 group-hover:border-purple-500/40 flex items-center justify-center shrink-0">
                  <img loading="lazy" className="w-full h-full object-contain rounded-xl" src={item.icon} alt={item.name + ' logo'} />
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="flex sm:flex-row flex-col sm:items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-white text-lg tracking-wide group-hover:text-purple-300 transition-colors duration-300">{item.name}</h4>
                  <span className="text-xs font-semibold px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 w-fit shrink-0">
                    {item.duration}
                  </span>
                </div>
                <p className="text-purple-400/90 text-xs font-bold mb-3 tracking-widest uppercase">{item.pos}</p>
                <ul className="list-disc pl-5 text-neutral-300 leading-relaxed space-y-1">{item.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;