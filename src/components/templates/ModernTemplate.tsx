
import React from 'react';
import { ResumeData } from '@/types/resume';

const ModernTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-modern font-inter">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-resume-primary">{personalInfo.name}</h1>
        <h2 className="text-xl text-resume-secondary mb-2">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap text-sm text-resume-dark gap-3">
          <div>{personalInfo.email}</div>
          <div>|</div>
          <div>{personalInfo.phone}</div>
          <div>|</div>
          <div>{personalInfo.location}</div>
          {personalInfo.website && (
            <>
              <div>|</div>
              <div>{personalInfo.website}</div>
            </>
          )}
          {personalInfo.linkedin && (
            <>
              <div>|</div>
              <div>{personalInfo.linkedin}</div>
            </>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold section-title">Professional Summary</h3>
        <p className="text-sm">{personalInfo.summary}</p>
      </div>

      {/* Experience */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold section-title">Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-resume-dark">{exp.position}</h4>
                <h5 className="text-resume-primary">{exp.company}{exp.location ? `, ${exp.location}` : ''}</h5>
              </div>
              <div className="text-sm text-resume-secondary">
                {exp.startDate} - {exp.endDate}
              </div>
            </div>
            <p className="text-sm mt-1 mb-2">{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="list-disc text-sm pl-5">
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
        <h3 className="text-lg font-semibold section-title">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-resume-dark">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
                <h5 className="text-resume-primary">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</h5>
              </div>
              <div className="text-sm text-resume-secondary">
                {edu.startDate} - {edu.endDate}
              </div>
            </div>
            {edu.gpa && <p className="text-sm mt-1">GPA: {edu.gpa}</p>}
            {edu.achievements && edu.achievements.length > 0 && (
              <ul className="list-disc text-sm pl-5 mt-1">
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
        <h3 className="text-lg font-semibold section-title">Skills</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {skills.map((skill) => (
            <span 
              key={skill.id} 
              className="bg-resume-light px-3 py-1 text-sm rounded-full"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      {/* Projects (if available) */}
      {projects && projects.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold section-title">Projects</h3>
          {projects.map((project) => (
            <div key={project.id} className="mb-4">
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-resume-dark">{project.name}</h4>
                {project.startDate && (
                  <div className="text-sm text-resume-secondary">
                    {project.startDate} - {project.endDate}
                  </div>
                )}
              </div>
              <p className="text-sm mt-1">{project.description}</p>
              {project.technologies && (
                <div className="text-sm mt-1">
                  <span className="font-medium">Technologies: </span>
                  {project.technologies.join(', ')}
                </div>
              )}
              {project.url && (
                <div className="text-sm text-resume-primary">
                  {project.url}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Additional sections (if available) */}
      <div className="grid grid-cols-2 gap-6">
        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold section-title">Certifications</h3>
            {certifications.map((cert) => (
              <div key={cert.id} className="mb-2">
                <h4 className="font-medium text-sm">{cert.name}</h4>
                <div className="text-xs text-resume-secondary">
                  {cert.issuer} | {cert.date}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold section-title">Languages</h3>
            {languages.map((lang) => (
              <div key={lang.id} className="mb-1 flex justify-between">
                <span className="text-sm">{lang.name}</span>
                <span className="text-xs text-resume-secondary">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        )}

        {/* Interests */}
        {interests && interests.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold section-title">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest, index) => (
                <span 
                  key={index} 
                  className="bg-resume-light px-2 py-1 text-xs rounded-full"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
