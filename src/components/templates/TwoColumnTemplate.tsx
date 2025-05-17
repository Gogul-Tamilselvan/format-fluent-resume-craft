
import React from 'react';
import { ResumeData } from '@/types/resume';

const TwoColumnTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-two-column font-sans">
      <div className="grid grid-cols-3">
        {/* Left column - sidebar */}
        <div className="bg-[#1A1F2C] text-white p-6 -ml-8 -mt-8 min-h-[11.5in]">
          {/* Profile photo placeholder as circle */}
          <div className="w-32 h-32 mx-auto rounded-full bg-[#3b82f6] mb-6 flex items-center justify-center text-2xl font-bold">
            {personalInfo.name.split(' ').map(name => name[0]).join('')}
          </div>
          
          {/* Name and title */}
          <div className="text-center mb-6">
            <h1 className="text-xl font-bold mb-1">{personalInfo.name}</h1>
            <h2 className="text-[#8E9196] text-sm">{personalInfo.title}</h2>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-3 mb-8">
            <h3 className="text-[#8E9196] text-xs uppercase tracking-wider font-bold pb-1 border-b border-[#2e3547]">
              Contact
            </h3>
            
            <div className="text-sm space-y-2">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="leading-tight break-all">{personalInfo.email}</span>
              </div>
              
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{personalInfo.phone}</span>
              </div>
              
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="leading-tight">{personalInfo.location}</span>
              </div>
              
              {personalInfo.linkedin && (
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-[#3b82f6]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span className="leading-tight break-all">{personalInfo.linkedin}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Skills with colored circles */}
          <div className="mb-8">
            <h3 className="text-[#8E9196] text-xs uppercase tracking-wider font-bold pb-1 border-b border-[#2e3547] mb-3">
              Skills
            </h3>
            
            {Object.entries(
              skills.reduce<Record<string, string[]>>((acc, skill) => {
                const category = skill.category || 'Other';
                if (!acc[category]) acc[category] = [];
                acc[category].push(skill.name);
                return acc;
              }, {})
            ).map(([category, skillNames]) => (
              <div key={category} className="mb-3">
                <h4 className="text-xs font-medium mb-1">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skillNames.map((name, i) => {
                    // Assign different colors to skill dots
                    const colors = [
                      'bg-[#3b82f6]',
                      'bg-[#8b5cf6]',
                      'bg-[#ec4899]',
                      'bg-[#f97316]',
                      'bg-[#10b981]'
                    ];
                    const color = colors[i % colors.length];
                    
                    return (
                      <div key={i} className="flex items-center gap-1 text-xs">
                        <div className={`w-2 h-2 rounded-full ${color}`}></div>
                        <span>{name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          
          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-8">
              <h3 className="text-[#8E9196] text-xs uppercase tracking-wider font-bold pb-1 border-b border-[#2e3547] mb-3">
                Languages
              </h3>
              
              <div className="space-y-3">
                {languages.map((lang) => {
                  // Calculate proficiency level for bar
                  let level = 30;
                  if (lang.proficiency.includes("Native") || lang.proficiency.includes("Fluent")) {
                    level = 100;
                  } else if (lang.proficiency.includes("Advanced")) {
                    level = 85;
                  } else if (lang.proficiency.includes("Intermediate")) {
                    level = 60;
                  } else if (lang.proficiency.includes("Basic") || lang.proficiency.includes("Beginner")) {
                    level = 30;
                  }
                  
                  return (
                    <div key={lang.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{lang.name}</span>
                        <span className="text-[#8E9196]">{lang.proficiency}</span>
                      </div>
                      <div className="w-full bg-[#2e3547] rounded-full h-1.5">
                        <div 
                          className="bg-[#3b82f6] h-1.5 rounded-full" 
                          style={{ width: `${level}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="text-[#8E9196] text-xs uppercase tracking-wider font-bold pb-1 border-b border-[#2e3547] mb-3">
                Interests
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <div 
                    key={index} 
                    className="text-xs bg-[#2e3547] px-2 py-1 rounded"
                  >
                    {interest}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Right column - main content */}
        <div className="col-span-2 p-6">
          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-[#3b82f6] font-bold text-lg pb-1 border-b border-gray-200 mb-2">About Me</h3>
            <p className="text-sm text-gray-700">{personalInfo.summary}</p>
          </div>
          
          {/* Experience */}
          <div className="mb-6">
            <h3 className="text-[#3b82f6] font-bold text-lg pb-1 border-b border-gray-200 mb-4">Professional Experience</h3>
            
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-1.5 before:w-2 before:h-2 before:bg-[#3b82f6] before:rounded-full">
                  <div className="flex justify-between items-start">
                    <h4 className="text-base font-bold text-gray-800">{exp.position}</h4>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <h5 className="text-sm font-medium text-[#3b82f6] mb-1">
                    {exp.company}{exp.location ? `, ${exp.location}` : ''}
                  </h5>
                  <p className="text-sm text-gray-700 mb-2">{exp.description}</p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="text-sm text-gray-700 list-disc pl-4 space-y-1">
                      {exp.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Education */}
          <div className="mb-6">
            <h3 className="text-[#3b82f6] font-bold text-lg pb-1 border-b border-gray-200 mb-4">Education</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className="border border-gray-100 rounded-lg shadow-sm p-3 bg-white">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold">
                      {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                    </h4>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                      {edu.startDate} - {edu.endDate}
                    </span>
                  </div>
                  <h5 className="text-xs text-[#3b82f6] font-medium">{edu.institution}</h5>
                  {edu.location && <div className="text-xs text-gray-600">{edu.location}</div>}
                  {edu.gpa && <div className="text-xs mt-1">GPA: {edu.gpa}</div>}
                </div>
              ))}
            </div>
          </div>
          
          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="mb-6">
              <h3 className="text-[#3b82f6] font-bold text-lg pb-1 border-b border-gray-200 mb-4">Projects</h3>
              
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="border-l-4 border-[#3b82f6] pl-4">
                    <h4 className="text-base font-bold text-gray-800">{project.name}</h4>
                    <p className="text-sm text-gray-700 my-1">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                            {tech}
                          </span>
                        ))}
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
              <h3 className="text-[#3b82f6] font-bold text-lg pb-1 border-b border-gray-200 mb-4">Certifications</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert) => (
                  <div key={cert.id} className="flex items-start gap-3">
                    <div className="text-[#3b82f6] mt-0.5">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">{cert.name}</h4>
                      <div className="text-xs text-gray-600">{cert.issuer} | {cert.date}</div>
                    </div>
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

export default TwoColumnTemplate;
