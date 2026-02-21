"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { Project } from "@/data/projects";

interface ProjectGridProps {
  projects: Project[];
}

const INITIAL_LOAD = 12;
const LOAD_MORE = 12;

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [displayCount, setDisplayCount] = useState(INITIAL_LOAD);

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + LOAD_MORE, projects.length));
  };

  const hasMore = displayCount < projects.length;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.slice(0, displayCount).map((project, index) => (
          <ProjectCard
            key={index}
            client={project.client}
            logo={project.logo}
            description={project.description}
            industry={project.industry}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 text-center">
          <button
            onClick={handleLoadMore}
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 rounded transition-colors"
          >
            Load More Projects
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <p className="text-sm text-industrial-gray-500 mt-3">
            Showing {displayCount} of {projects.length} projects
          </p>
        </div>
      )}
    </>
  );
}
