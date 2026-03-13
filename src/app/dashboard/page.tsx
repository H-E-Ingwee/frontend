"use client";

import Link from "next/link";

export default function Dashboard() {
  // TODO: Fetch user projects
  const projects = []; // Placeholder

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Projects</h1>
          <Link
            href="/projects/new"
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            New Project
          </Link>
        </div>
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">No projects yet</h2>
            <p className="text-gray-500 mb-6">Start your first storyboard project</p>
            <Link
              href="/projects/new"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
            >
              Create Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
                <p className="text-gray-600 mb-4">Created {project.createdAt}</p>
                <Link
                  href={`/projects/${project.id}`}
                  className="text-purple-600 hover:text-purple-500"
                >
                  Open Project
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}