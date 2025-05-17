
import React from 'react';
import { ResumeData } from '@/types/resume';

const MinimalTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-minimal font-inter">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-normal tracking-wide uppercase">{personalInfo.name}</h1>
        <h2 className="text-resume-secondary text-sm uppercase tracking-wider mb-2">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap justify-center text-xs gap-2">
          <div>{personalInfo.email}</div>
          <div>•</div>
          <div>{personalInfo.phone}</div>
          <div>•</div>
          <div>{personalInfo.location}</div>
          {personalInfo.website && (
            <>
              <div>•</div>
              <div>{personalInfo.website}</div>
            </>
          )}
          {personalInfo.linkedin && (
            <>
              <div>•</div>
              <div>{personalInfo.linkedin}</div>
            </>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6">
        <h3 className="section-title">Profile</h3>
        <p className="text-sm">{personalInfo.summary}</p>
      </div>

      {/* Experience */}
      <div className="mb-6">
        <h3 className="section-title">Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h4 className="text-sm font-medium">{exp.position}</h4>
              <span className="text-xs text-resume-secondary">
                {exp.startDate} - {exp.endDate}
              </span>
            </div>
            <h5 className="text-xs text-resume-secondary mb-1">{exp.company}{exp.location ? `, ${exp.location}` : ''}</h5>
            <p className="text-xs mb-1">{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="text-xs list-disc pl-4">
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
        <h3 className="section-title">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h4 className="text-sm font-medium">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
              <span className="text-xs text-resume-secondary">
                {edu.startDate} - {edu.endDate}
              </span>
            </div>
            <h5 className="text-xs text-resume-secondary mb-1">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</h5>
            {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
            {edu.achievements && edu.achievements.length > 0 && (
              <ul className="text-xs list-disc pl-4">
                {edu.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="mb-6">
        <h3 className="section-title">Skills</h3>
        <div className="text-xs">
          {/* Group skills by category if available */}
          {Object.entries(
            skills.reduce<Record<string, string[]>>((acc, skill) => {
              const category = skill.category || 'Other';
              if (!acc[category]) acc[category] = [];
              acc[category].push(skill.name);
              return acc;
            }, {})
          ).map(([category, skillNames]) => (
            <div key={category} className="mb-2">
              <span className="font-medium">{category}: </span>
              {skillNames.join(', ')}
            </div>
          ))}
        </div>
      </div>

      {/* Two column layout for additional sections */}
      <div className="grid grid-cols-2 gap-4">
        {/* Projects (if available) */}
        {projects && projects.length > 0 && (
          <div>
            <h3 className="section-title">Projects</h3>
            {projects.map((project) => (
              <div key={project.id} className="mb-3">
                <h4 className="text-xs font-medium">{project.name}</h4>
                <p className="text-xs mb-1">{project.description}</p>
                {project.technologies && (
                  <div className="text-xs italic">
                    Technologies: {project.technologies.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div>
            <h3 className="section-title">Certifications</h3>
            {certifications.map((cert) => (
              <div key={cert.id} className="mb-2">
                <div className="text-xs font-medium">{cert.name}</div>
                <div className="text-xs">{cert.issuer} | {cert.date}</div>
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div>
            <h3 className="section-title">Languages</h3>
            {languages.map((lang) => (
              <div key={lang.id} className="flex justify-between text-xs mb-1">
                <span>{lang.name}</span>
                <span className="text-resume-secondary">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        )}

        {/* Interests */}
        {interests && interests.length > 0 && (
          <div>
            <h3 className="section-title">Interests</h3>
            <p className="text-xs">{interests.join(', ')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MinimalTemplate;
