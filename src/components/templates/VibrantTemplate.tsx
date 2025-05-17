
import React from 'react';
import { ResumeData } from '@/types/resume';

const VibrantTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-vibrant font-sans">
      {/* Header with vibrant gradient */}
      <div className="bg-gradient-to-r from-[#9b87f5] to-[#D946EF] text-white p-6 -mx-8 -mt-8 mb-6">
        <h1 className="text-3xl font-bold">{personalInfo.name}</h1>
        <h2 className="text-xl">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap text-sm gap-x-4 gap-y-1 mt-3">
          <div>{personalInfo.email}</div>
          <div>{personalInfo.phone}</div>
          <div>{personalInfo.location}</div>
          {personalInfo.website && <div>{personalInfo.website}</div>}
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left column - about 1/3 of the width */}
        <div className="bg-[#F1F0FB] p-4 rounded-lg">
          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#7E69AB] mb-2">About Me</h3>
            <p className="text-sm">{personalInfo.summary}</p>
          </div>

          {/* Skills - with colorful tags */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#7E69AB] mb-2">Skills</h3>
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
                    <span key={i} className="text-xs bg-[#E5DEFF] text-[#6E59A5] px-2 py-1 rounded-full">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#7E69AB] mb-2">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="mb-2">
                  <div className="flex justify-between text-sm">
                    <span>{lang.name}</span>
                    <span className="text-xs bg-[#D3E4FD] text-[#0EA5E9] px-2 py-0.5 rounded-full">
                      {lang.proficiency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-[#7E69AB] mb-2">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span 
                    key={index} 
                    className="text-xs bg-[#FDE1D3] text-[#F97316] px-2 py-1 rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column - about 2/3 of the width */}
        <div className="col-span-2">
          {/* Experience */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#7E69AB] pb-1 border-b-2 border-[#D6BCFA] mb-3">Experience</h3>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-5">
                <div className="flex flex-wrap justify-between gap-2 mb-1">
                  <h4 className="text-base font-semibold">{exp.position}</h4>
                  <span className="text-xs bg-[#FEC6A1] text-[#403E43] px-2 py-0.5 rounded-full">
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <h5 className="text-sm text-[#8B5CF6]">{exp.company}</h5>
                {exp.location && <div className="text-xs text-gray-600 mb-1">{exp.location}</div>}
                <p className="text-sm mb-1">{exp.description}</p>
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
            <h3 className="text-lg font-bold text-[#7E69AB] pb-1 border-b-2 border-[#D6BCFA] mb-3">Education</h3>
            {education.map((edu) => (
              <div key={edu.id} className="mb-4">
                <div className="flex flex-wrap justify-between gap-2 mb-1">
                  <h4 className="font-semibold">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
                  <span className="text-xs bg-[#FEF7CD] text-[#403E43] px-2 py-0.5 rounded-full">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <h5 className="text-sm">{edu.institution}</h5>
                {edu.location && <div className="text-xs text-gray-600">{edu.location}</div>}
                {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#7E69AB] pb-1 border-b-2 border-[#D6BCFA] mb-3">Projects</h3>
              {projects.map((project) => (
                <div key={project.id} className="mb-3 p-3 bg-[#F2FCE2] rounded-lg">
                  <h4 className="text-base font-medium">{project.name}</h4>
                  <p className="text-sm mb-1">{project.description}</p>
                  {project.technologies && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-white text-[#403E43] px-2 py-0.5 rounded-full">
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
              <h3 className="text-lg font-bold text-[#7E69AB] pb-1 border-b-2 border-[#D6BCFA] mb-3">Certifications</h3>
              <div className="grid grid-cols-2 gap-2">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-2 bg-[#FFDEE2] rounded-lg">
                    <h4 className="text-sm font-medium">{cert.name}</h4>
                    <div className="text-xs">{cert.issuer} | {cert.date}</div>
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

export default VibrantTemplate;
