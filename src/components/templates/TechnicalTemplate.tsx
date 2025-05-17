
import React from 'react';
import { ResumeData } from '@/types/resume';

const TechnicalTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  // Group skills by category for technical template
  const skillsByCategory = skills.reduce<Record<string, string[]>>((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill.name);
    return acc;
  }, {});

  return (
    <div className="resume-page template-technical font-mono">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">{personalInfo.name}</h1>
        <h2 className="text-lg text-gray-600">{personalInfo.title}</h2>
        
        {/* Contact Info in code-like format */}
        <div className="mt-2 text-sm font-mono border border-gray-200 p-2 bg-gray-50 rounded">
          <div><span className="text-blue-600">email:</span> {personalInfo.email}</div>
          <div><span className="text-blue-600">phone:</span> {personalInfo.phone}</div>
          <div><span className="text-blue-600">location:</span> {personalInfo.location}</div>
          {personalInfo.github && (
            <div><span className="text-blue-600">github:</span> {personalInfo.github}</div>
          )}
          {personalInfo.linkedin && (
            <div><span className="text-blue-600">linkedin:</span> {personalInfo.linkedin}</div>
          )}
        </div>
      </div>

      {/* Technical Skills - highlighted in this template */}
      <div className="mb-6">
        <h3 className="text-lg font-bold border-b-2 border-gray-300 pb-1 mb-2">
          <span className="text-blue-600">&lt;</span>
          Technical Skills
          <span className="text-blue-600">&gt;</span>
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(skillsByCategory).map(([category, skills]) => (
            <div key={category} className="border border-gray-200 p-2 rounded">
              <div className="font-bold text-blue-600">{category}</div>
              <div className="flex flex-wrap gap-1 mt-1">
                {skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="bg-gray-100 px-2 py-0.5 rounded text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects - highlighted in technical template */}
      {projects && projects.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-bold border-b-2 border-gray-300 pb-1 mb-2">
            <span className="text-blue-600">&lt;</span>
            Projects
            <span className="text-blue-600">&gt;</span>
          </h3>
          
          {projects.map((project) => (
            <div key={project.id} className="mb-4 border border-gray-200 p-2 rounded">
              <h4 className="font-bold">{project.name}</h4>
              {project.url && <div className="text-blue-600 text-sm">{project.url}</div>}
              <p className="text-sm mt-1">{project.description}</p>
              {project.technologies && (
                <div className="mt-1">
                  <span className="text-sm font-semibold">Technologies: </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index} 
                        className="bg-gray-100 px-2 py-0.5 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      <div className="mb-6">
        <h3 className="text-lg font-bold border-b-2 border-gray-300 pb-1 mb-2">
          <span className="text-blue-600">&lt;</span>
          Experience
          <span className="text-blue-600">&gt;</span>
        </h3>
        
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h4 className="font-bold">{exp.company}</h4>
              <div className="text-gray-600 text-sm">
                {exp.startDate} - {exp.endDate}
              </div>
            </div>
            <div className="text-blue-600">{exp.position}</div>
            {exp.location && <div className="text-sm text-gray-600 mb-1">{exp.location}</div>}
            
            <p className="text-sm mt-1">{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="list-disc text-sm pl-5 mt-1">
                {exp.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mb-6">
        <h3 className="text-lg font-bold border-b-2 border-gray-300 pb-1 mb-2">
          <span className="text-blue-600">&lt;</span>
          Education
          <span className="text-blue-600">&gt;</span>
        </h3>
        
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <div>
                <h4 className="font-bold">{edu.institution}</h4>
                <div>{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</div>
              </div>
              <div className="text-gray-600 text-sm">
                {edu.startDate} - {edu.endDate}
              </div>
            </div>
            {edu.location && <div className="text-sm text-gray-600">{edu.location}</div>}
            {edu.gpa && <div className="text-sm">GPA: {edu.gpa}</div>}
          </div>
        ))}
      </div>

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-bold border-b-2 border-gray-300 pb-1 mb-2">
            <span className="text-blue-600">&lt;</span>
            Certifications
            <span className="text-blue-600">&gt;</span>
          </h3>
          
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <div key={cert.id} className="border border-gray-200 p-2 rounded text-sm">
                <div className="font-bold">{cert.name}</div>
                <div>{cert.issuer} | {cert.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicalTemplate;
