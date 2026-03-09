import Image from "next/image";
import { Project } from "@/data/projects";
import { TECH_ICONS } from "@/data/tech-icons";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group flex flex-col rounded-xl border border-black/10 overflow-hidden shadow-md hover:shadow-xl transition-shadow">
      <div className="bg-[#6D8196] px-6 py-5">
        <h3 className="text-lg font-semibold text-white justify-self-center">
          {project.name}
        </h3>
      </div>

      <div className="flex flex-col flex-1 bg-white/5 px-6 py-5 min-h-52">
        <p className="text-sm text-[#4A4A4A]">{project.description}</p>

        <div className="mt-auto pt-5 flex items-end justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => {
              const icon = TECH_ICONS[tech];

              return (
                <div
                  key={tech}
                  className="flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:animate-bounce transition"
                  title={tech}
                >
                  {icon ? (
                    <Image
                      src={icon}
                      alt={tech}
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  ) : (
                    <span className="text-xs text-[#4A4A4A]">{tech}</span>
                  )}
                </div>
              );
            })}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-4 py-2 rounded-lg bg-[#4A4A4A] text-white text-sm border border-[#6D8196] hover:bg-transparent hover:text-[#6D8196] transition"
            >
              View Project
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
