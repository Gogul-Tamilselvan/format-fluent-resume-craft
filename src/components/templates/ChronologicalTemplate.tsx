
import React from 'react';
import { ResumeData } from '@/types/resume';

const ChronologicalTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-chronological font-sans">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="text-2xl font-bold">{personalInfo.name}</h1>
        <h2 className="text-lg text-gray-700">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap justify-center gap-3 text-sm mt-2">
          <div>{personalInfo.email}</div>
          <div>•</div>
          <div>{personalInfo.phone}</div>
          <div>•</div>
          <div>{personalInfo.location}</div>
          {personalInfo.linkedin && (
            <>
              <div>•</div>
              <div>{personalInfo.linkedin}</div>
            </>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="mb-5">
        <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Professional Summary</h3>
        <p className="text-sm">{personalInfo.summary}</p>
      </div>

      {/* Experience - chronological focus */}
      <div className="mb-5">
        <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Work Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <div>
                <h4 className="font-bold">{exp.position}</h4>
                <h5 className="text-gray-700">{exp.company}{exp.location ? `, ${exp.location}` : ''}</h5>
              </div>
              <div className="text-sm font-medium">
                {exp.startDate} - {exp.endDate}
              </div>
            </div>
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
      <div className="mb-5">
        <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <div>
                <h4 className="font-bold">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
                <h5 className="text-gray-700">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</h5>
              </div>
              <div className="text-sm font-medium">
                {edu.startDate} - {edu.endDate}
              </div>
            </div>
            {edu.gpa && <p className="text-sm">GPA: {edu.gpa}</p>}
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
      <div className="mb-5">
        <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Skills</h3>
        <div className="text-sm grid grid-cols-1 sm:grid-cols-2 gap-2">
          {Object.entries(
            skills.reduce<Record<string, string[]>>((acc, skill) => {
              const category = skill.category || 'Other';
              if (!acc[category]) acc[category] = [];
              acc[category].push(skill.name);
              return acc;
            }, {})
          ).map(([category, skillNames]) => (
            <div key={category} className="mb-1">
              <span className="font-medium">{category}: </span>
              {skillNames.join(', ')}
            </div>
          ))}
        </div>
      </div>

      {/* Additional sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Projects (if available) */}
        {projects && projects.length > 0 && (
          <div>
            <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Projects</h3>
            {projects.map((project) => (
              <div key={project.id} className="mb-2">
                <h4 className="font-medium text-sm">{project.name}</h4>
                <p className="text-sm">{project.description}</p>
                {project.technologies && (
                  <div className="text-xs italic mt-1">
                    Technologies: {project.technologies.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Certifications and Languages */}
        <div>
          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div className="mb-3">
              <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-1">
                  <div className="text-sm font-medium">{cert.name}</div>
                  <div className="text-xs">{cert.issuer} | {cert.date}</div>
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-3">
              <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between text-sm mb-1">
                  <span>{lang.name}</span>
                  <span className="text-gray-600">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="font-bold text-lg border-b-2 border-gray-300 pb-1 mb-2">Interests</h3>
              <p className="text-sm">{interests.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChronologicalTemplate;
