import React from 'react';

const AboutUs = () => {
  const developer = {
    name: 'Jahidul Islam',
    bio: `I am a passionate web developer with experience in building
          full-stack applications using React, Node.js, and MongoDB.`,
    projectsCount: 8,
    projects: [
      {
        name: 'Tour assignment Website',
        url: 'https://gregarious-lamington-ac334d.netlify.app/',
      },
      {
        name: 'E-commerce Doctor App',
        url: 'https://dashing-boba-beefaf.netlify.app/',
      },
      {
        name: 'Blog Platform',
        url: 'https://venerable-puppy-21e5d8.netlify.app/',
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="card bg-base-200 shadow-xl p-6">
        <h1 className="text-4xl font-bold mb-4">About the Developer</h1>
        <p className="mb-4 text-lg">{developer.bio}</p>

        <div className="mb-6">
          <span className="badge badge-primary text-lg font-semibold">
            Total Projects Created: {developer.projectsCount}
          </span>
        </div>

        <h2 className="text-2xl font-semibold mb-4">Projects Links</h2>
        <ul className="list-disc list-inside space-y-2">
          {developer.projects.map((project, i) => (
            <li key={i}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link link-primary hover:underline"
              >
                {project.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-primary"
          >
            Github Profile
          </a>
          <a
            href="https://linkedin.com/in/jahidul"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-secondary"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
