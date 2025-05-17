
import React from 'react';
import { ResumeData } from '@/types/resume';

const ModernColorTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-modern-color font-sans">
      <div className="grid grid-cols-12 gap-0 h-full">
        {/* Left sidebar with accent color */}
        <div className="col-span-4 bg-[#1A1F2C] text-white p-6">
          {/* Profile photo (optional) */}
          <div className="mb-6 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-[#8E9196] flex items-center justify-center text-3xl font-bold">
              {personalInfo.name.charAt(0)}
            </div>
          </div>

          <h1 className="text-2xl font-bold mb-1">{personalInfo.name}</h1>
          <h2 className="text-lg text-[#9b87f5] mb-4">{personalInfo.title}</h2>

          {/* Contact Info */}
          <div className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#9b87f5] mb-2">Contact</h3>
            <div className="text-sm space-y-1">
              <div>{personalInfo.email}</div>
              <div>{personalInfo.phone}</div>
              <div>{personalInfo.location}</div>
              {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
              {personalInfo.website && <div>{personalInfo.website}</div>}
            </div>
          </div>

          {/* Skills */}
          <div className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#9b87f5] mb-2">Skills</h3>
            <div className="space-y-3">
              {Object.entries(
                skills.reduce<Record<string, string[]>>((acc, skill) => {
                  const category = skill.category || 'Other';
                  if (!acc[category]) acc[category] = [];
                  acc[category].push(skill.name);
                  return acc;
                }, {})
              ).map(([category, skillNames]) => (
                <div key={category}>
                  <h4 className="text-xs uppercase text-[#8E9196]">{category}</h4>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {skillNames.map((name, i) => (
                      <span key={i} className="text-xs bg-[#403E43] px-2 py-0.5 rounded">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#9b87f5] mb-2">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="mb-2">
                  <div className="flex justify-between">
                    <span className="text-sm">{lang.name}</span>
                    <span className="text-xs">{lang.proficiency}</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#403E43] rounded-full mt-1">
                    <div 
                      className="h-full bg-[#9b87f5] rounded-full"
                      style={{ 
                        width: lang.proficiency === 'Native' ? '100%' : 
                               lang.proficiency === 'Fluent' ? '85%' : 
                               lang.proficiency === 'Advanced' ? '75%' : 
                               lang.proficiency === 'Intermediate' ? '50%' : '25%' 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#9b87f5] mb-2">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span key={index} className="text-xs bg-[#403E43] px-2 py-0.5 rounded">{interest}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main content area */}
        <div className="col-span-8 p-6">
          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#9b87f5] pb-1 border-b mb-2">Profile</h3>
            <p className="text-sm">{personalInfo.summary}</p>
          </div>

          {/* Experience */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#9b87f5] pb-1 border-b mb-3">Experience</h3>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-baseline flex-wrap">
                  <h4 className="text-base font-bold">{exp.position}</h4>
                  <span className="text-xs font-medium text-[#8E9196]">
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <h5 className="text-sm font-medium">{exp.company}</h5>
                  {exp.location && <span className="text-xs text-[#8E9196]">• {exp.location}</span>}
                </div>
                <p className="text-sm my-1">{exp.description}</p>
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
            <h3 className="text-lg font-bold text-[#9b87f5] pb-1 border-b mb-3">Education</h3>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="flex justify-between items-baseline flex-wrap">
                  <h4 className="text-base font-bold">
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  </h4>
                  <span className="text-xs font-medium text-[#8E9196]">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <h5 className="text-sm font-medium">{edu.institution}</h5>
                  {edu.location && <span className="text-xs text-[#8E9196]">• {edu.location}</span>}
                </div>
                {edu.gpa && <div className="text-xs">GPA: {edu.gpa}</div>}
              </div>
            ))}
          </div>

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#9b87f5] pb-1 border-b mb-3">Projects</h3>
              {projects.map((project) => (
                <div key={project.id} className="mb-3">
                  <h4 className="text-base font-bold">{project.name}</h4>
                  <p className="text-sm mb-1">{project.description}</p>
                  {project.technologies && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-[#F1F0FB] text-[#7E69AB] px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-[#9b87f5] pb-1 border-b mb-3">Certifications</h3>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border border-[#F1F0FB] p-2 rounded">
                    <h4 className="text-sm font-bold">{cert.name}</h4>
                    <div className="text-xs text-[#8E9196]">{cert.issuer} | {cert.date}</div>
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

export default ModernColorTemplate;
