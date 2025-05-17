
import React from 'react';
import { ResumeData } from '@/types/resume';

const SimpleTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-simple font-inter">
      {/* Header */}
      <div className="mb-4 pb-2">
        <h1 className="text-2xl font-bold text-blue-500">{personalInfo.name}</h1>
        <h2 className="text-lg text-gray-700">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap text-sm gap-x-3 gap-y-1 mt-1 text-gray-600">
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
        </div>
      </div>

      {/* Summary */}
      <div className="mb-4">
        <h3 className="font-bold border-b border-gray-300 mb-2">Professional Summary</h3>
        <p className="text-sm">{personalInfo.summary}</p>
      </div>

      {/* Experience */}
      <div className="mb-4">
        <h3 className="font-bold border-b border-gray-300 mb-2">Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h4 className="font-medium">{exp.position}, {exp.company}</h4>
              <div className="text-sm text-gray-600">
                {exp.startDate} - {exp.endDate}
              </div>
            </div>
            {exp.location && <div className="text-sm text-gray-600 italic">{exp.location}</div>}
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
      <div className="mb-4">
        <h3 className="font-bold border-b border-gray-300 mb-2">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <div>
                <h4 className="font-medium">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
                <h5>{edu.institution}{edu.location ? `, ${edu.location}` : ''}</h5>
              </div>
              <div className="text-sm text-gray-600">
                {edu.startDate} - {edu.endDate}
              </div>
            </div>
            {edu.gpa && <p className="text-sm mt-1">GPA: {edu.gpa}</p>}
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="mb-4">
        <h3 className="font-bold border-b border-gray-300 mb-2">Skills</h3>
        <div className="text-sm">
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
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h3 className="font-bold border-b border-gray-300 mb-2">Projects</h3>
          {projects.map((project) => (
            <div key={project.id} className="mb-3">
              <h4 className="font-medium">{project.name}</h4>
              <p className="text-sm">{project.description}</p>
              {project.technologies && (
                <div className="text-sm italic">
                  Technologies: {project.technologies.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SimpleTemplate;
