
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ResumeData, ResumeTemplate } from '@/types/resume';
import { toast } from 'sonner';
import { defaultResumeData } from '@/data/defaultResumeData';
import { templates } from '@/data/templates';

interface ResumeContextProps {
  resumeData: ResumeData;
  updateResumeData: (newData: Partial<ResumeData>) => void;
  updateSection: <K extends keyof ResumeData>(
    section: K,
    data: ResumeData[K]
  ) => void;
  selectedTemplate: ResumeTemplate;
  setSelectedTemplate: (template: ResumeTemplate) => void;
  availableTemplates: ResumeTemplate[];
  importResume: (data: any) => void;
  resetToDefault: () => void;
}

const ResumeContext = createContext<ResumeContextProps | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate>(templates[0]);
  const availableTemplates = templates;

  // Try to load resume data from localStorage on initial mount
  useEffect(() => {
    const savedResumeData = localStorage.getItem('resumeData');
    const savedTemplateId = localStorage.getItem('selectedTemplateId');
    
    if (savedResumeData) {
      try {
        const parsedData = JSON.parse(savedResumeData);
        setResumeData(parsedData);
      } catch (error) {
        console.error('Failed to parse saved resume data:', error);
      }
    }
    
    if (savedTemplateId) {
      const template = templates.find(t => t.id === savedTemplateId);
      if (template) {
        setSelectedTemplate(template);
      }
    }
  }, []);

  // Save to localStorage whenever data or template changes
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
    localStorage.setItem('selectedTemplateId', selectedTemplate.id);
  }, [resumeData, selectedTemplate]);

  const updateResumeData = (newData: Partial<ResumeData>) => {
    setResumeData(prevData => ({ ...prevData, ...newData }));
  };

  const updateSection = <K extends keyof ResumeData>(
    section: K,
    data: ResumeData[K]
  ) => {
    setResumeData(prevData => ({
      ...prevData,
      [section]: data,
    }));
  };

  const importResume = (data: any) => {
    try {
      // Validate that the imported data matches our structure
      if (!data.personalInfo) {
        throw new Error('Invalid resume format - missing personal information');
      }
      
      setResumeData(data);
      toast.success('Resume data imported successfully');
    } catch (error) {
      console.error('Import error:', error);
      toast.error('Failed to import resume data. Please check the format.');
    }
  };

  const resetToDefault = () => {
    setResumeData(defaultResumeData);
    toast.success('Resume reset to default template');
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        updateResumeData,
        updateSection,
        selectedTemplate,
        setSelectedTemplate,
        availableTemplates,
        importResume,
        resetToDefault,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResumeContext = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResumeContext must be used within a ResumeProvider');
  }
  return context;
};
