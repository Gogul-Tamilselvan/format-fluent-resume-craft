
import React from 'react';
import { ResumeData } from '@/types/resume';

const ExecutiveTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-executive font-sans">
      {/* Header with dark background */}
      <div className="bg-gray-800 text-white p-6 -mx-8 -mt-8">
        <h1 className="text-3xl font-bold uppercase">{personalInfo.name}</h1>
        <h2 className="text-xl mt-1">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap text-sm gap-x-4 gap-y-1 mt-3">
          <div>{personalInfo.email}</div>
          <div>{personalInfo.phone}</div>
          <div>{personalInfo.location}</div>
          {personalInfo.website && <div>{personalInfo.website}</div>}
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
        </div>
      </div>

      {/* Professional Summary with border */}
      <div className="mt-6 mb-6 border-l-4 border-gray-800 pl-4">
        <h3 className="text-lg font-bold mb-2">Executive Summary</h3>
        <p>{personalInfo.summary}</p>
      </div>

      {/* Experience */}
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-3 pb-1 border-b-2 border-gray-800">Professional Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-5">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h4 className="text-base font-bold">{exp.company}</h4>
              <div className="text-sm font-medium">
                {exp.startDate} - {exp.endDate}
              </div>
            </div>
            <h5 className="text-base font-semibold">{exp.position}</h5>
            {exp.location && <div className="text-sm italic mb-1">{exp.location}</div>}
            <p className="text-sm mb-2">{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="list-disc pl-5">
                {exp.achievements.map((achievement, index) => (
                  <li key={index} className="text-sm">{achievement}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-3 pb-1 border-b-2 border-gray-800">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h4 className="font-bold">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
              <div className="text-sm font-medium">
                {edu.startDate} - {edu.endDate}
              </div>
            </div>
            <h5 className="text-base">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</h5>
            {edu.gpa && <p className="text-sm">GPA: {edu.gpa}</p>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        <div>
          <h3 className="text-lg font-bold mb-3 pb-1 border-b-2 border-gray-800">Core Competencies</h3>
          <ul className="grid grid-cols-1 gap-1">
            {skills.map((skill) => (
              <li key={skill.id} className="text-sm">• {skill.name}</li>
            ))}
          </ul>
        </div>

        {/* Additional Sections */}
        <div>
          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-bold mb-3 pb-1 border-b-2 border-gray-800">Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-2">
                  <div className="font-medium">{cert.name}</div>
                  <div className="text-sm">{cert.issuer} | {cert.date}</div>
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-bold mb-3 pb-1 border-b-2 border-gray-800">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between mb-1">
                  <span className="text-sm">{lang.name}</span>
                  <span className="text-sm italic">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExecutiveTemplate;
