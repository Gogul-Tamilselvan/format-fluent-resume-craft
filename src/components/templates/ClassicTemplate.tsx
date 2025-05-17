
import React from 'react';
import { ResumeData } from '@/types/resume';

const ClassicTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-classic font-serif">
      {/* Header */}
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-300">
        <h1 className="text-3xl font-bold uppercase tracking-wide">{personalInfo.name}</h1>
        <h2 className="text-xl italic">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="flex flex-wrap justify-center text-sm gap-2 mt-2">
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
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6">
        <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Summary</h3>
        <p>{personalInfo.summary}</p>
      </div>

      {/* Experience */}
      <div className="mb-6">
        <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Experience</h3>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h4 className="font-bold">{exp.position}</h4>
              <div className="text-sm italic">
                {exp.startDate} - {exp.endDate}
              </div>
            </div>
            <h5 className="font-semibold">{exp.company}{exp.location ? `, ${exp.location}` : ''}</h5>
            <p className="mt-1">{exp.description}</p>
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className="list-disc pl-5 mt-1">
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
        <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Education</h3>
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h4 className="font-bold">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</h4>
              <div className="text-sm italic">
                {edu.startDate} - {edu.endDate}
              </div>
            </div>
            <h5 className="font-semibold">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</h5>
            {edu.gpa && <p className="mt-1">GPA: {edu.gpa}</p>}
          </div>
        ))}
      </div>

      {/* Two column layout for Skills and Additional Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        <div>
          <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Skills</h3>
          <div>
            {Object.entries(
              skills.reduce<Record<string, string[]>>((acc, skill) => {
                const category = skill.category || 'Other';
                if (!acc[category]) acc[category] = [];
                acc[category].push(skill.name);
                return acc;
              }, {})
            ).map(([category, skillNames]) => (
              <div key={category} className="mb-2">
                <span className="font-semibold">{category}: </span>
                {skillNames.join(', ')}
              </div>
            ))}
          </div>
        </div>

        {/* Additional sections */}
        <div>
          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Languages</h3>
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between mb-1">
                  <span>{lang.name}</span>
                  <span className="italic">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-2">
                  <div className="font-semibold">{cert.name}</div>
                  <div>{cert.issuer}, {cert.date}</div>
                </div>
              ))}
            </div>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2 border-b border-gray-300">Interests</h3>
              <p>{interests.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassicTemplate;
