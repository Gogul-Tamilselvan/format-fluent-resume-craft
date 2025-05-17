
import React, { useRef } from 'react';
import { useResumeContext } from '@/context/ResumeContext';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Download, FileText } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';

const ResumePreview: React.FC = () => {
  const { resumeData, selectedTemplate } = useResumeContext();
  const resumeRef = useRef<HTMLDivElement>(null);
  
  // Render the current template component with the resume data
  const TemplateComponent = selectedTemplate.component;
  
  const downloadPDF = async () => {
    if (!resumeRef.current) return;
    
    toast.loading('Generating PDF...');
    
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${resumeData.personalInfo.name.replace(/\s+/g, '_')}_resume.pdf`);
      
      toast.dismiss();
      toast.success('PDF downloaded successfully');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.dismiss();
      toast.error('Failed to generate PDF. Please try again.');
    }
  };
  
  const downloadDOC = () => {
    if (!resumeRef.current) return;
    
    toast.loading('Generating DOC...');
    
    try {
      // Create simple HTML content based on resume data
      const title = resumeData.personalInfo.name;
      const htmlContent = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset="utf-8">
          <title>${title} Resume</title>
          <style>
          body { font-family: Arial, sans-serif; }
          </style>
        </head>
        <body>
          <h1>${resumeData.personalInfo.name}</h1>
          <p>${resumeData.personalInfo.title}</p>
          <p>${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.location}</p>
          <h2>Summary</h2>
          <p>${resumeData.personalInfo.summary}</p>
          <h2>Experience</h2>
          ${resumeData.experience.map(exp => `
            <div>
              <h3>${exp.position} at ${exp.company}</h3>
              <p>${exp.startDate} - ${exp.endDate}</p>
              <p>${exp.description}</p>
              ${exp.achievements ? `<ul>${exp.achievements.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
            </div>
          `).join('')}
          <h2>Education</h2>
          ${resumeData.education.map(edu => `
            <div>
              <h3>${edu.degree} - ${edu.institution}</h3>
              <p>${edu.startDate} - ${edu.endDate}</p>
            </div>
          `).join('')}
          <h2>Skills</h2>
          <p>${resumeData.skills.map(skill => skill.name).join(', ')}</p>
        </body>
        </html>
      `;
      
      // Convert the HTML to a Blob
      const blob = new Blob([htmlContent], { type: 'application/msword' });
      
      // Create a download link
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${resumeData.personalInfo.name.replace(/\s+/g, '_')}_resume.doc`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.dismiss();
      toast.success('DOC downloaded successfully');
    } catch (error) {
      console.error('Error generating DOC:', error);
      toast.dismiss();
      toast.error('Failed to generate DOC. Please try again.');
    }
  };

  return (
    <Card className="h-full bg-gray-100 border-none">
      <div className="p-4 flex justify-end gap-2 bg-white shadow-sm">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" onClick={downloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Download as PDF</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" onClick={downloadDOC}>
                <FileText className="w-4 h-4 mr-2" />
                DOC
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Download as Word document</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      <ScrollArea className="h-[calc(100vh-7rem)]">
        <div className="p-8 flex justify-center">
          <div ref={resumeRef} className="shadow-lg">
            <TemplateComponent resumeData={resumeData} />
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
};

export default ResumePreview;
