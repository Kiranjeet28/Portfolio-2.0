import { myProjects } from '../constants';

export default function Projects() {
  return (
    <section id="projects" className="c-space my-20">
      <h2 className="head-text">Selected projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-9">
        {myProjects.map(project => (
          <article key={project.title} className="flex flex-col rounded-2xl border border-white/10 overflow-hidden bg-[#101014]">
            <img loading="lazy" src={project.image} width="960" height="600" alt={project.title + ' homepage'} />
            <div className="flex flex-col flex-1 p-5 gap-4">
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="text-neutral-300 leading-relaxed">{project.desc}</p>
              <ul className="flex flex-wrap gap-2 mb-3">
                {project.tags.map(tag => <li key={tag} className="text-xs text-purple-200 bg-purple-500/10 rounded-full px-3 py-1">{tag}</li>)}
              </ul>
              <div className="flex items-center gap-4 flex-wrap mt-auto">
                <a className="action" target="_blank" rel="noreferrer" href={project.href}>Live site ↗</a>
                <a className="text-purple-300 hover:underline text-sm" target="_blank" rel="noreferrer"
                  href={'https://github.com/kiranjeet28/' + project.repo}>Related GitHub repo ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
