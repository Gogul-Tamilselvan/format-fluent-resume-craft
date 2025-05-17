
import React from 'react';
import { ResumeData } from '@/types/resume';

const CompactTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-compact font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
        <div>
          <h1 className="text-2xl font-bold">{personalInfo.name}</h1>
          <h2 className="text-lg text-gray-600">{personalInfo.title}</h2>
        </div>
        <div className="text-sm text-right mt-2 sm:mt-0">
          <div>{personalInfo.email}</div>
          <div>{personalInfo.phone}</div>
          <div>{personalInfo.location}</div>
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
        </div>
      </div>

      <div className="text-xs leading-tight space-y-3">
        {/* Summary - very brief in compact format */}
        <div>
          <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Profile</h3>
          <p>{personalInfo.summary}</p>
        </div>

        {/* Experience */}
        <div>
          <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Experience</h3>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-2">
              <div className="flex justify-between items-baseline">
                <span className="font-bold">{exp.company}</span>
                <span className="text-gray-600">
                  {exp.startDate} - {exp.endDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="italic">{exp.position}</span>
                {exp.location && <span>{exp.location}</span>}
              </div>
              <p className="mt-0.5">{exp.description}</p>
              {exp.achievements && exp.achievements.length > 0 && (
                <ul className="list-disc ml-4 mt-0.5">
                  {exp.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Education - simplified for compact layout */}
        <div>
          <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Education</h3>
          {education.map((edu) => (
            <div key={edu.id} className="mb-1.5">
              <div className="flex justify-between">
                <span className="font-bold">{edu.institution}</span>
                <span className="text-gray-600">
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
              <div>
                {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                {edu.location && <span>, {edu.location}</span>}
                {edu.gpa && <span> (GPA: {edu.gpa})</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Skills - compact horizontal list */}
        <div>
          <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Skills</h3>
          <div>
            {Object.entries(
              skills.reduce<Record<string, string[]>>((acc, skill) => {
                const category = skill.category || 'Other';
                if (!acc[category]) acc[category] = [];
                acc[category].push(skill.name);
                return acc;
              }, {})
            ).map(([category, skillNames]) => (
              <div key={category}>
                <span className="font-medium">{category}: </span>
                {skillNames.join(', ')}
              </div>
            ))}
          </div>
        </div>

        {/* Additional sections in compact format */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Projects - if they exist */}
          {projects && projects.length > 0 && (
            <div>
              <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Projects</h3>
              {projects.map((project) => (
                <div key={project.id} className="mb-1">
                  <div className="font-medium">{project.name}</div>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications - if they exist */}
          {certifications && certifications.length > 0 && (
            <div>
              <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-1">
                  <div>{cert.name}</div>
                  <div className="text-gray-600">{cert.issuer}, {cert.date}</div>
                </div>
              ))}
            </div>
          )}

          {/* Languages - if they exist */}
          {languages && languages.length > 0 && (
            <div>
              <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span key={lang.id}>{lang.name} ({lang.proficiency})</span>
                ))}
              </div>
            </div>
          )}

          {/* Interests - if they exist */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="font-bold uppercase tracking-wide border-b border-gray-400 mb-1">Interests</h3>
              <p>{interests.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompactTemplate;
