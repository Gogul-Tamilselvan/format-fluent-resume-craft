
import React from 'react';
import { ResumeData } from '@/types/resume';

const GradientTemplate: React.FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, interests } = resumeData;

  return (
    <div className="resume-page template-gradient font-sans">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#d946ef] text-white p-8 -mx-8 -mt-8 mb-8 rounded-b-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-1">{personalInfo.name}</h1>
        <h2 className="text-xl mb-4">{personalInfo.title}</h2>
        
        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
            {personalInfo.email}
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            {personalInfo.phone}
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            {personalInfo.location}
          </div>
          {personalInfo.linkedin && (
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              {personalInfo.linkedin}
            </div>
          )}
        </div>
      </div>
      
      {/* Summary */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-[#8b5cf6] mb-2">About Me</h3>
        <p className="text-gray-700">{personalInfo.summary}</p>
      </div>
      
      {/* Main content in two columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column - smaller */}
        <div>
          {/* Skills with gradient badges */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Skills</h3>
            {Object.entries(
              skills.reduce<Record<string, string[]>>((acc, skill) => {
                const category = skill.category || 'Other';
                if (!acc[category]) acc[category] = [];
                acc[category].push(skill.name);
                return acc;
              }, {})
            ).map(([category, skillNames], index) => (
              <div key={category} className="mb-3">
                <h4 className="text-sm font-semibold">{category}</h4>
                <div className="flex flex-wrap gap-1 mt-1">
                  {skillNames.map((name, i) => {
                    // Create different gradients based on skill index
                    const gradients = [
                      'from-[#3b82f6] to-[#8b5cf6]',
                      'from-[#8b5cf6] to-[#d946ef]',
                      'from-[#0ea5e9] to-[#3b82f6]',
                      'from-[#f97316] to-[#ec4899]',
                      'from-[#10b981] to-[#0ea5e9]'
                    ];
                    const gradient = gradients[(index + i) % gradients.length];
                    
                    return (
                      <span 
                        key={i} 
                        className={`text-xs text-white bg-gradient-to-r ${gradient} px-2 py-1 rounded-full`}
                      >
                        {name}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          
          {/* Education */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Education</h3>
            {education.map((edu) => (
              <div key={edu.id} className="mb-4 bg-[#f5f3ff] p-3 rounded-md">
                <h4 className="font-bold text-[#6d28d9]">
                  {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                </h4>
                <h5 className="text-sm font-medium">{edu.institution}</h5>
                <div className="text-xs text-gray-600 mb-1">
                  {edu.startDate} - {edu.endDate}
                </div>
                {edu.location && <div className="text-xs text-gray-600">{edu.location}</div>}
                {edu.gpa && <p className="text-xs font-medium mt-1">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
          
          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Languages</h3>
              {languages.map((lang, index) => {
                // Create different gradients for language proficiency bars
                const gradients = [
                  'from-[#3b82f6] to-[#8b5cf6]',
                  'from-[#8b5cf6] to-[#d946ef]',
                  'from-[#0ea5e9] to-[#3b82f6]',
                  'from-[#f97316] to-[#ec4899]',
                  'from-[#10b981] to-[#0ea5e9]'
                ];
                const gradient = gradients[index % gradients.length];
                
                // Calculate proficiency percentage
                let percentage = "40%";
                if (lang.proficiency.includes("Advanced") || lang.proficiency.includes("Native")) {
                  percentage = "95%";
                } else if (lang.proficiency.includes("Intermediate")) {
                  percentage = "70%";
                } else if (lang.proficiency.includes("Basic") || lang.proficiency.includes("Beginner")) {
                  percentage = "40%";
                }
                
                return (
                  <div key={lang.id} className="mb-3">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-xs text-gray-600">{lang.proficiency}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${gradient} rounded-full`}
                        style={{ width: percentage }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          {/* Interests */}
          {interests && interests.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => {
                  // Create different gradient backgrounds
                  const gradients = [
                    'from-[#3b82f6] to-[#8b5cf6]',
                    'from-[#8b5cf6] to-[#d946ef]',
                    'from-[#0ea5e9] to-[#3b82f6]',
                    'from-[#f97316] to-[#ec4899]',
                    'from-[#10b981] to-[#0ea5e9]'
                  ];
                  const gradient = gradients[index % gradients.length];
                  
                  return (
                    <span 
                      key={index} 
                      className={`text-xs text-white bg-gradient-to-r ${gradient} px-2 py-1 rounded-full`}
                    >
                      {interest}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        
        {/* Right column - larger */}
        <div className="col-span-2">
          {/* Experience */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Experience</h3>
            <div className="space-y-5">
              {experience.map((exp, index) => {
                // Create different colored borders for each experience
                const borders = [
                  'border-l-[#8b5cf6]',
                  'border-l-[#3b82f6]',
                  'border-l-[#ec4899]',
                  'border-l-[#f97316]',
                  'border-l-[#10b981]'
                ];
                const border = borders[index % borders.length];
                
                return (
                  <div key={exp.id} className={`pl-4 border-l-4 ${border}`}>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-base font-bold text-gray-800">{exp.position}</h4>
                      <span className="text-xs bg-[#f5f3ff] text-[#8b5cf6] px-2 py-1 rounded-full">
                        {exp.startDate} - {exp.endDate}
                      </span>
                    </div>
                    <h5 className="text-sm font-semibold text-[#8b5cf6] mb-1">{exp.company}</h5>
                    {exp.location && <div className="text-xs text-gray-600 mb-2">{exp.location}</div>}
                    <p className="text-sm text-gray-700 mb-2">{exp.description}</p>
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                        {exp.achievements.map((achievement, index) => (
                          <li key={index}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Projects</h3>
              <div className="grid grid-cols-1 gap-4">
                {projects.map((project, index) => {
                  // Create different gradient backgrounds
                  const gradients = [
                    'from-[#f5f3ff] to-[#ede9fe]',
                    'from-[#e0f2fe] to-[#dbeafe]',
                    'from-[#fce7f3] to-[#fdf2f8]',
                    'from-[#fff7ed] to-[#ffedd5]',
                    'from-[#ecfdf5] to-[#d1fae5]'
                  ];
                  const gradient = gradients[index % gradients.length];
                  
                  return (
                    <div 
                      key={project.id} 
                      className={`p-4 bg-gradient-to-r ${gradient} rounded-lg`}
                    >
                      <h4 className="text-base font-bold text-gray-800">{project.name}</h4>
                      <p className="text-sm text-gray-700 my-2">{project.description}</p>
                      {project.technologies && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.technologies.map((tech, i) => (
                            <span key={i} className="text-xs bg-white/70 text-gray-700 px-2 py-1 rounded-full border border-gray-200">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-[#8b5cf6] pb-1 border-b border-[#d8b4fe] mb-3">Certifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert, index) => {
                  // Different background colors for certifications
                  const bgs = [
                    'bg-[#f5f3ff]',
                    'bg-[#dbeafe]',
                    'bg-[#fdf2f8]',
                    'bg-[#ffedd5]',
                    'bg-[#d1fae5]'
                  ];
                  const bg = bgs[index % bgs.length];
                  
                  return (
                    <div key={cert.id} className={`p-3 ${bg} rounded-lg`}>
                      <h4 className="text-sm font-semibold text-gray-800">{cert.name}</h4>
                      <div className="text-xs text-gray-600">
                        {cert.issuer} | {cert.date}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GradientTemplate;
