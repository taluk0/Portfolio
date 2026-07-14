import Image from "next/image";
import { Header } from "@/components/header";
import { Section } from "@/components/section";
import { EXPERIENCES } from "@/data/experiences";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { TECHNOLOGIES } from "@/data/technologies";
import { TechScroller } from "@/components/TechScroller";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F5F5] text-[#4A4A4A]">
      <Header />

      <section
        id="home"
        className="scroll-mt-24 border-b border-black/10 min-h-[calc(100vh-57px)] flex items-center"
      >
        <div className="w-full max-w-screen-xl mx-auto px-6 py-24 flex items-center justify-between">
          <div>
            <p className="text-[#4A4A4A]">Hi, I’m</p>
            <h1 className="mt-2 text-6xl font-bold tracking-tight">
              Timothy Aluko
            </h1>
            <p className="mt-4 text-lg text-[#4A4A4A]">
              CS & Economics Student | Software Engineer
            </p>

            <div className="mt-8 flex gap-3">
              <a
                href="#projects"
                className="px-4 py-2 rounded-lg bg-[#6D8196] text-white border border-[#6D8196] hover:bg-transparent hover:text-[#6D8196] transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg border border-[#6D8196] text-[#6D8196] hover:bg-[#6D8196] hover:text-white transition"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="mr-16 shrink-0">
            <Image
              src="/profile/profile.png"
              alt="Timothy Aluko"
              width={320}
              height={320}
              className="rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <Section id="experience" title="Experiences">
        <div className="space-y-10">
          {EXPERIENCES.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="border-l border-black/10 pl-6"
            >
              <div className="flex flex-wrap justify-between items-center">
                <h3 className="text-lg font-semibold">
                  {exp.company} |{" "}
                  <span className="text-base text-[#4A4A4A]">{exp.role}</span>
                </h3>
                <span className="text-sm text-[#4A4A4A]">
                  {exp.startDate} — {exp.endDate}
                </span>
              </div>

              <ul className="mt-3 list-disc list-inside text-[#4A4A4A] space-y-1">
                {exp.description.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs rounded-md border bg-[#6D8196] text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Some Things I've Built">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Section>

      <Section id="about" title="About Me">
        <p className="text-[#4A4A4A]">
          Hey, I'm Timothy. I'm passionate about technology with a strong
          interest in finance and software engineering. I enjoy building things
          that solve real problems, and outside of tech, I love soccer, music,
          and poetry.
        </p>
      </Section>

      <Section id="tech" title="Technologies">
        <TechScroller techs={TECHNOLOGIES} />
      </Section>

      <Section id="contact" title="Reach Out!">
        <div className="grid grid-cols-2 gap-4">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/timothy-aluko/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-xl border border-black/10 bg-white/5 shadow-sm hover:shadow-md hover:border-[#6D8196] transition"
          >
            <Image
              src="/tech/linkedin.png"
              alt="LinkedIn"
              width={36}
              height={36}
              className="object-contain shrink-0"
            />
            <div>
              <p className="font-semibold text-[#4A4A4A]">LinkedIn</p>
              <p className="text-sm text-[#6D8196]">
                linkedin.com/in/timothy-aluko
              </p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/taluk0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-xl border border-black/10 bg-white/5 shadow-sm hover:shadow-md hover:border-[#6D8196] transition"
          >
            <Image
              src="/tech/github.svg"
              alt="GitHub"
              width={36}
              height={36}
              className="object-contain shrink-0"
            />
            <div>
              <p className="font-semibold text-[#4A4A4A]">GitHub</p>
              <p className="text-sm text-[#6D8196]">github.com/taluk0</p>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:aluko.timothy@outlook.com"
            className="group flex items-center gap-4 p-5 rounded-xl border border-black/10 bg-white/5 shadow-sm hover:shadow-md hover:border-[#6D8196] transition"
          >
            <div className="w-9 h-9 shrink-0 flex items-center justify-center text-[#4A4A4A] group-hover:text-[#6D8196] transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-[#4A4A4A]">Email</p>
              <p className="text-sm text-[#6D8196]">
                aluko.timothy@outlook.com
              </p>
            </div>
          </a>
        </div>
      </Section>

      <footer className="border-t bg-[#6D8196] border-black/10 py-10">
        <div className="max-w-6xl mx-auto px-6 text-sm text-[#9AA7BD]">
          © {new Date().getFullYear()} Timothy Aluko
        </div>
      </footer>
    </main>
  );
}
