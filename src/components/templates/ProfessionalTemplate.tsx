
import React from 'react';
import { ResumeData } from '@/types/resume';

const ProfessionalTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-professional font-poppins">
      {/* Header with contact info on the right */}
      <div className="flex justify-between items-start mb-6 pb-2 border-b border-gray-300">
        <div>
          <h1 className="text-2xl font-bold text-resume-dark">{personalInfo.name}</h1>
          <h2 className="text-lg text-resume-primary">{personalInfo.title}</h2>
        </div>
        <div className="text-right text-sm">
          <div>{personalInfo.email}</div>
          <div>{personalInfo.phone}</div>
          <div>{personalInfo.location}</div>
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6">
        <h3 className="section-title text-lg">Summary</h3>
        <p className="text-sm">{personalInfo.summary}</p>
      </div>

      {/* Experience */}
      <div className="mb-6">
        <h3 className="section-title text-lg">Professional Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-5">
            <div className="flex justify-between mb-1">
              <h4 className="font-semibold text-resume-dark">{exp.company}</h4>
              <span className="text-sm font-medium">
                {exp.startDate} - {exp.endDate}
              </span>
            </div>
            <div className="mb-1">
              <h5 className="italic text-resume-primary">{exp.position}</h5>
              {exp.location && <span className="text-sm text-resume-secondary">{exp.location}</span>}
            </div>
            <p className="text-sm mb-2">{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="text-sm list-disc pl-5">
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
        <h3 className="section-title text-lg">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-4">
            <div className="flex justify-between mb-1">
              <h4 className="font-semibold text-resume-dark">{edu.institution}</h4>
              <span className="text-sm font-medium">
                {edu.startDate} - {edu.endDate}
              </span>
            </div>
            <h5 className="italic text-resume-primary">
              {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
            </h5>
            {edu.location && <div className="text-sm text-resume-secondary">{edu.location}</div>}
            {edu.gpa && <div className="text-sm">GPA: {edu.gpa}</div>}
            {edu.achievements && edu.achievements.length > 0 && (
              <ul className="text-sm list-disc pl-5 mt-1">
                {edu.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Skills - displayed in categories */}
      <div className="mb-6">
        <h3 className="section-title text-lg">Skills</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(
            skills.reduce<Record<string, string[]>>((acc, skill) => {
              const category = skill.category || 'Other';
              if (!acc[category]) acc[category] = [];
              acc[category].push(skill.name);
              return acc;
            }, {})
          ).map(([category, skillNames]) => (
            <div key={category} className="mb-3">
              <h4 className="font-medium text-sm mb-1">{category}:</h4>
              <p className="text-sm">{skillNames.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional sections in two columns */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left column */}
        <div>
          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="mb-6">
              <h3 className="section-title text-lg">Key Projects</h3>
              {projects.map((project) => (
                <div key={project.id} className="mb-3">
                  <h4 className="font-medium text-resume-dark">{project.name}</h4>
                  <p className="text-sm mb-1">{project.description}</p>
                  {project.technologies && (
                    <div className="text-sm">
                      <span className="italic">Technologies: </span>
                      {project.technologies.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div className="mb-6">
              <h3 className="section-title text-lg">Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-2">
                  <h4 className="text-sm font-medium">{cert.name}</h4>
                  <div className="text-sm text-resume-secondary">
                    {cert.issuer} | {cert.date}
                    {cert.expiryDate && ` to ${cert.expiryDate}`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div>
          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-6">
              <h3 className="section-title text-lg">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between mb-2">
                  <span className="text-sm">{lang.name}</span>
                  <span className="text-sm text-resume-secondary">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="section-title text-lg">Interests</h3>
              <p className="text-sm">{interests.join(' • ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
