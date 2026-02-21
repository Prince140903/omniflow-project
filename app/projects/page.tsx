import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import ProjectGrid from "@/components/ProjectGrid";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects - Omniflow Technologies",
  description:
    "Portfolio of 36+ completed industrial pump projects. Fine Organic, Hindustan Unilever, Lupin, JSW, Reliance, and more across pharmaceutical, chemical, and industrial sectors.",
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
              <p className="text-3xl font-bold text-accent-yellow">7+</p>
              <p className="text-sm text-primary-200 mt-1">
                Industries Served
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent-yellow">25+</p>
              <p className="text-sm text-primary-200 mt-1">
                Years Experience
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent-yellow">100+</p>
              <p className="text-sm text-primary-200 mt-1">
                Satisfied Clients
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
            subtitle="Our track record includes installations for leading companies across pharmaceutical, chemical, steel, and commercial sectors."
          />

          <ProjectGrid projects={projects} />
        </div>
      </section>

      <CTASection
        title="Want to See Omniflow at Work?"
        subtitle="Contact us to discuss how we can deliver similar results for your facility."
      />
    </main>
  );
}
