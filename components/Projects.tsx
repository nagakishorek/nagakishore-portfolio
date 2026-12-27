import projects from "@/content/projects";

export default function Projects() {
  return (
    <section id="projects" className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <p className="text-blue-400 uppercase tracking-[0.25em] text-sm text-center mb-4">
          Selected work
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-5">
          Featured Projects
        </h2>
        <p className="text-gray-400 text-center max-w-3xl mx-auto mb-14 leading-7">
          Practical cloud infrastructure, Kubernetes and DevSecOps work showcasing Infrastructure as Code and secure CI/CD practices.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col bg-gray-900 rounded-2xl border border-gray-800 p-7 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-4 text-blue-400">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((item) => (
                  <span
                    key={item}
                    className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex justify-center text-center bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold transition"
                >
                  View on GitHub <span aria-hidden="true" className="ml-2">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}