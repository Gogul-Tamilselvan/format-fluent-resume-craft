
import React from 'react';
import { ResumeData } from '@/types/resume';

const CreativeTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-creative font-poppins">
      {/* Header with accent color background */}
      <div className="bg-resume-accent text-white p-6 -mx-8 -mt-8 mb-6">
        <h1 className="text-3xl font-bold">{personalInfo.name}</h1>
        <h2 className="text-xl">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap text-sm mt-3 gap-4">
          <div>{personalInfo.email}</div>
          <div>{personalInfo.phone}</div>
          <div>{personalInfo.location}</div>
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
        </div>
      </div>

      {/* Two column layout for the rest of the resume */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left column - about 1/3 of the width */}
        <div>
          {/* Summary */}
          <div className="mb-6">
            <h3 className="section-title text-resume-accent font-bold mb-2">About Me</h3>
            <p className="text-sm">{personalInfo.summary}</p>
          </div>

          {/* Skills */}
          <div className="mb-6">
            <h3 className="section-title text-resume-accent font-bold mb-2">Skills</h3>
            {Object.entries(
              skills.reduce<Record<string, string[]>>((acc, skill) => {
                const category = skill.category || 'Other';
                if (!acc[category]) acc[category] = [];
                acc[category].push(skill.name);
                return acc;
              }, {})
            ).map(([category, skillNames]) => (
              <div key={category} className="mb-3">
                <h4 className="text-sm font-semibold">{category}</h4>
                <div className="flex flex-wrap gap-1 mt-1">
                  {skillNames.map((name, i) => (
                    <span key={i} className="text-xs bg-resume-light text-resume-dark px-2 py-1 rounded-full">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="mb-6">
            <h3 className="section-title text-resume-accent font-bold mb-2">Education</h3>
            {education.map((edu) => (
              <div key={edu.id} className="mb-4">
                <h4 className="text-sm font-semibold">{edu.degree}</h4>
                <div className="text-sm font-medium">{edu.institution}</div>
                <div className="text-xs text-resume-secondary mb-1">
                  {edu.startDate} - {edu.endDate}
                </div>
                {edu.fieldOfStudy && (
                  <div className="text-xs">{edu.fieldOfStudy}</div>
                )}
                {edu.gpa && (
                  <div className="text-xs">GPA: {edu.gpa}</div>
                )}
              </div>
            ))}
          </div>

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-6">
              <h3 className="section-title text-resume-accent font-bold mb-2">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="mb-1">
                  <div className="flex justify-between text-sm">
                    <span>{lang.name}</span>
                    <span className="text-xs text-resume-secondary">{lang.proficiency}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="section-title text-resume-accent font-bold mb-2">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span 
                    key={index} 
                    className="text-xs bg-resume-light text-resume-dark px-2 py-1 rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column - about 2/3 of the width */}
        <div className="col-span-2 border-l-2 border-resume-accent pl-6">
          {/* Experience */}
          <div className="mb-6">
            <h3 className="section-title text-resume-accent font-bold mb-4">Experience</h3>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-5 relative">
                {/* Timeline dot */}
                <div className="absolute -left-9 top-1 w-3 h-3 bg-resume-accent rounded-full"></div>

                <div>
                  <h4 className="text-base font-semibold">{exp.position}</h4>
                  <div className="flex justify-between items-baseline mb-1">
                    <h5 className="text-sm text-resume-primary">{exp.company}</h5>
                    <span className="text-xs text-resume-secondary">
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  {exp.location && (
                    <div className="text-xs text-resume-secondary mb-2">{exp.location}</div>
                  )}
                  <p className="text-sm mb-1">{exp.description}</p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="text-xs list-disc pl-4">
                      {exp.achievements.map((achievement, index) => (
                        <li key={index} className="mb-1">{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="mb-6">
              <h3 className="section-title text-resume-accent font-bold mb-4">Projects</h3>
              <div className="grid grid-cols-1 gap-4">
                {projects.map((project) => (
                  <div key={project.id} className="border-l-2 border-resume-light pl-4 relative">
                    {/* Timeline dot */}
                    <div className="absolute -left-1.5 top-1 w-3 h-3 bg-resume-light rounded-full border-2 border-resume-accent"></div>
                    
                    <h4 className="text-base font-medium">{project.name}</h4>
                    {project.startDate && (
                      <div className="text-xs text-resume-secondary mb-1">
                        {project.startDate} - {project.endDate}
                      </div>
                    )}
                    <p className="text-sm mb-1">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="text-xs bg-resume-light text-resume-dark px-2 py-0.5 rounded-full">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    {project.url && (
                      <div className="text-xs text-resume-accent mt-1">
                        {project.url}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <h3 className="section-title text-resume-accent font-bold mb-4">Certifications</h3>
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border-l-2 border-resume-light pl-4 relative">
                    {/* Timeline dot */}
                    <div className="absolute -left-1.5 top-1 w-3 h-3 bg-resume-light rounded-full border-2 border-resume-accent"></div>
                    
                    <h4 className="text-sm font-medium">{cert.name}</h4>
                    <div className="text-xs">{cert.issuer}</div>
                    <div className="text-xs text-resume-secondary">
                      {cert.date}
                      {cert.expiryDate && ` - ${cert.expiryDate}`}
                    </div>
                    {cert.url && (
                      <div className="text-xs text-resume-accent mt-1">
                        {cert.url}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
