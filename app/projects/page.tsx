import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects - Omniflow Technologies",
  description:
    "Portfolio of completed industrial pump projects. Croda Chemicals, JSW, Cipla, BASF, and more across pharmaceutical, chemical, and steel industries.",
};

export default function ProjectsPage() {
  return (
    <main>
      <PageBanner
        title="Our Projects"
        subtitle="A portfolio of successful installations across diverse industries"
        breadcrumbs={[{ label: "Projects" }]}
      />

      {/* Overview Stats */}
      <section className="bg-primary-900 text-white">
        <div className="container-wide py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-accent-yellow">
                {projects.length}+
              </p>
              <p className="text-sm text-primary-200 mt-1">
                Major Projects
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent-yellow">5+</p>
              <p className="text-sm text-primary-200 mt-1">
                Industries Served
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent-yellow">6+</p>
              <p className="text-sm text-primary-200 mt-1">
                Cities Covered
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent-yellow">60+</p>
              <p className="text-sm text-primary-200 mt-1">
                Clients Served
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeading
            title="Featured Projects"
            subtitle="Our track record includes installations for leading companies across pharmaceutical, chemical, steel, healthcare, and hospitality sectors."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                client={project.client}
                logo={project.logo}
                location={project.location}
                scope={project.scope}
                industry={project.industry}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to See Omniflow at Work?"
        subtitle="Contact us to discuss how we can deliver similar results for your facility."
      />
    </main>
  );
}
