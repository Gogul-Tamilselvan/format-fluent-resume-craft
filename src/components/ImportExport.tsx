
import React, { useRef, useState } from 'react';
import { useResumeContext } from '@/context/ResumeContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Upload, Download, FileJson, Info } from 'lucide-react';
import { toast } from 'sonner';
import { 
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';

const ImportExport: React.FC = () => {
  const { resumeData, importResume, resetToDefault } = useResumeContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  
  const handleImportClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        importResume(json);
        setOpen(false);
      } catch (error) {
        console.error('Error parsing JSON file:', error);
        toast.error('Invalid JSON file. Please try again with a valid file.');
      }
    };
    
    reader.onerror = () => {
      toast.error('Failed to read file. Please try again.');
    };
    
    reader.readAsText(file);
    
    // Reset the input so the same file can be selected again
    e.target.value = '';
  };
  
  const handleExportJSON = () => {
    const dataStr = JSON.stringify(resumeData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resumeData.personalInfo.name.replace(/\s+/g, '_')}_resume_data.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    toast.success('Resume data exported as JSON');
    setOpen(false);
  };
  
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset to default data? This will erase all your current content.')) {
      resetToDefault();
      setOpen(false);
    }
  };
  
  const jsonFormatExample = `{
  "personalInfo": {
    "name": "Your Name",
    "email": "email@example.com",
    "phone": "123-456-7890",
    "location": "City, Country",
    "title": "Your Job Title",
    "linkedin": "linkedin.com/in/yourusername",
    "summary": "A brief professional summary about yourself."
  },
  "experience": [
    {
      "id": "exp1",
      "company": "Company Name",
      "position": "Job Title",
      "location": "City, Country",
      "startDate": "Jan 2020",
      "endDate": "Present",
      "description": "Description of your responsibilities",
      "achievements": ["Achievement 1", "Achievement 2"]
    }
  ],
  "education": [
    {
      "id": "edu1",
      "institution": "University Name",
      "degree": "Degree",
      "fieldOfStudy": "Your Field",
      "location": "City, Country",
      "startDate": "Sep 2016",
      "endDate": "May 2020",
      "gpa": "3.8"
    }
  ],
  "skills": [
    {
      "id": "skill1",
      "name": "Skill Name",
      "category": "Technical"
    }
  ]
}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <FileJson className="w-4 h-4" />
          <span>Import/Export</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Import & Export Resume Data</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium">Import Resume</h4>
              
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Info className="h-4 w-4" />
                    <span className="sr-only">JSON Format Info</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80" align="end">
                  <div className="space-y-2">
                    <h5 className="font-medium">JSON Format for Import</h5>
                    <p className="text-sm text-muted-foreground">Your JSON file should follow this structure:</p>
                    <pre className="text-xs bg-muted p-2 rounded-md overflow-auto max-h-60">
                      {jsonFormatExample}
                    </pre>
                    <p className="text-xs text-muted-foreground">This is a minimal example. You can include additional sections like projects, certifications, languages, and interests.</p>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">
              Import your resume data from a JSON file
            </p>
            <Button onClick={handleImportClick} className="w-full gap-2">
              <Upload className="w-4 h-4" />
              <span>Import JSON</span>
            </Button>
            <input 
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="application/json"
              onChange={handleFileChange}
            />
          </div>
          
          <Separator />
          
          <div>
            <h4 className="text-sm font-medium mb-2">Export Resume</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Save your resume data to a JSON file
            </p>
            <Button onClick={handleExportJSON} className="w-full gap-2">
              <Download className="w-4 h-4" />
              <span>Export as JSON</span>
            </Button>
          </div>
          
          <Separator />
          
          <div>
            <h4 className="text-sm font-medium mb-2">Reset Resume</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Reset to default resume template data
            </p>
            <Button onClick={handleReset} variant="destructive" className="w-full">
              Reset to Default
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImportExport;
