
import React, { useState } from 'react';
import { useResumeContext } from '@/context/ResumeContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import PersonalInfoEditor from './editors/PersonalInfoEditor';
import ExperienceEditor from './editors/ExperienceEditor';
import EducationEditor from './editors/EducationEditor';
import SkillsEditor from './editors/SkillsEditor';
import ProjectsEditor from './editors/ProjectsEditor';
import CertificationsEditor from './editors/CertificationsEditor';
import LanguagesEditor from './editors/LanguagesEditor';
import InterestsEditor from './editors/InterestsEditor';
import { toast } from 'sonner';

const ResumeEditor: React.FC = () => {
  const [activeTab, setActiveTab] = useState('personal');
  
  return (
    <Card className="h-full border-none shadow-none">
      <ScrollArea className="resume-editor h-full">
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full mb-4 flex flex-wrap">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="certifications">Certifications</TabsTrigger>
              <TabsTrigger value="languages">Languages</TabsTrigger>
              <TabsTrigger value="interests">Interests</TabsTrigger>
            </TabsList>
            
            <TabsContent value="personal" className="animate-fade-in">
              <PersonalInfoEditor />
            </TabsContent>
            
            <TabsContent value="experience" className="animate-fade-in">
              <ExperienceEditor />
            </TabsContent>
            
            <TabsContent value="education" className="animate-fade-in">
              <EducationEditor />
            </TabsContent>
            
            <TabsContent value="skills" className="animate-fade-in">
              <SkillsEditor />
            </TabsContent>
            
            <TabsContent value="projects" className="animate-fade-in">
              <ProjectsEditor />
            </TabsContent>
            
            <TabsContent value="certifications" className="animate-fade-in">
              <CertificationsEditor />
            </TabsContent>
            
            <TabsContent value="languages" className="animate-fade-in">
              <LanguagesEditor />
            </TabsContent>
            
            <TabsContent value="interests" className="animate-fade-in">
              <InterestsEditor />
            </TabsContent>
          </Tabs>
        </CardContent>
      </ScrollArea>
    </Card>
  );
};

export default ResumeEditor;
