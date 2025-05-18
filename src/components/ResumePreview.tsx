import React, { useRef, useState } from 'react';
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
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Render the current template component with the resume data
  const TemplateComponent = selectedTemplate.component;
  
  const downloadPDF = async () => {
    if (!resumeRef.current) return;
    
    setIsGenerating(true);
    toast.loading('Generating PDF... Please wait');
    
    try {
      // Wait for any fonts to load
      await document.fonts.ready;
      
      // Add a specific class for print styling
      const resumeContainer = resumeRef.current;
      resumeContainer.classList.add('printing');
      
      // Create PDF with standard dimensions
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'letter',
        compress: true,
      });
      
      // Get the dimensions of the container
      const containerWidth = resumeContainer.offsetWidth;
      const containerHeight = resumeContainer.offsetHeight;
      
      // Calculate page dimensions
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      // Calculate total pages needed
      const pxToPoints = 0.75; // Conversion from px to points
      const totalHeightInPoints = containerHeight * pxToPoints;
      const totalPages = Math.ceil(totalHeightInPoints / pageHeight);
      
      // Capture and add each page
      for (let i = 0; i < totalPages; i++) {
        // Create a clone for capturing to avoid issues with scrolling
        const container = resumeContainer.cloneNode(true) as HTMLElement;
        document.body.appendChild(container);
        container.style.position = 'absolute';
        container.style.left = '-9999px';
        container.style.width = `${containerWidth}px`;
        container.style.height = `${containerHeight}px`;
        
        // Configure canvas options - capture the full height at once
        const canvas = await html2canvas(container, {
          scale: 2, // Higher scale for better quality
          useCORS: true,
          logging: false,
          allowTaint: true,
          backgroundColor: '#ffffff',
          windowHeight: containerHeight,
          height: containerHeight
        });
        
        // For the first page
        if (i === 0) {
          // Add first page image
          const imgData = canvas.toDataURL('image/jpeg', 0.95);
          pdf.addImage(
            imgData, 
            'JPEG', 
            0, 
            0, 
            pageWidth, 
            Math.min(pageHeight, (canvas.height * pxToPoints))
          );
          
          // If we have more than one page, add them
          if (totalPages > 1) {
            const pagesPortion = canvas.height / totalPages;
            
            for (let page = 1; page < totalPages; page++) {
              pdf.addPage();
              pdf.addImage(
                imgData,
                'JPEG',
                0,
                -page * pageHeight,
                pageWidth,
                canvas.height * pxToPoints
              );
            }
          }
        }
        
        // Remove the clone
        document.body.removeChild(container);
      }
      
      // Remove printing class
      resumeContainer.classList.remove('printing');
      
      // Save the PDF
      pdf.save(`${resumeData.personalInfo.name.replace(/\s+/g, '_')}_resume.pdf`);
      
      setIsGenerating(false);
      toast.dismiss();
      toast.success('PDF downloaded successfully');
    } catch (error) {
      console.error('Error generating PDF:', error);
      setIsGenerating(false);
      toast.dismiss();
      toast.error('Failed to generate PDF. Please try again.');
    }
  };
  
  const downloadDOC = () => {
    if (!resumeRef.current) return;
    
    setIsGenerating(true);
    toast.loading('Generating DOC... Please wait');
    
    try {
      // Create better HTML content from the resume data
      const title = resumeData.personalInfo.name;
      const styles = `
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; line-height: 1.5; }
        h1 { font-size: 24px; margin-bottom: 5px; color: #2563eb; }
        h2 { font-size: 18px; margin-top: 5px; margin-bottom: 15px; color: #4b5563; }
        h3 { font-size: 16px; margin-top: 20px; margin-bottom: 10px; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; }
        .contact-info { margin-bottom: 20px; }
        .section { margin-bottom: 20px; }
        .item { margin-bottom: 15px; }
        .item-header { display: flex; justify-content: space-between; }
        .item-title { font-weight: bold; }
        .item-subtitle { color: #4b5563; }
        .item-date { color: #6b7280; }
        ul { margin-top: 5px; padding-left: 25px; }
      `;
      
      const htmlContent = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset="utf-8">
          <title>${title} Resume</title>
          <style>${styles}</style>
        </head>
        <body>
          <h1>${resumeData.personalInfo.name}</h1>
          <h2>${resumeData.personalInfo.title}</h2>
          <div class="contact-info">
            ${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.location}
            ${resumeData.personalInfo.linkedin ? ` | ${resumeData.personalInfo.linkedin}` : ''}
          </div>

          <div class="section">
            <h3>Summary</h3>
            <p>${resumeData.personalInfo.summary}</p>
          </div>
          
          <div class="section">
            <h3>Experience</h3>
            ${resumeData.experience.map(exp => `
              <div class="item">
                <div class="item-header">
                  <div class="item-title">${exp.position}</div>
                  <div class="item-date">${exp.startDate} - ${exp.endDate}</div>
                </div>
                <div class="item-subtitle">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
                <p>${exp.description}</p>
                ${exp.achievements ? `<ul>${exp.achievements.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
              </div>
            `).join('')}
          </div>
          
          <div class="section">
            <h3>Education</h3>
            ${resumeData.education.map(edu => `
              <div class="item">
                <div class="item-header">
                  <div class="item-title">${edu.degree}${edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}</div>
                  <div class="item-date">${edu.startDate} - ${edu.endDate}</div>
                </div>
                <div class="item-subtitle">${edu.institution}${edu.location ? `, ${edu.location}` : ''}</div>
                ${edu.gpa ? `<div>GPA: ${edu.gpa}</div>` : ''}
              </div>
            `).join('')}
          </div>
          
          <div class="section">
            <h3>Skills</h3>
            <p>${resumeData.skills.map(skill => skill.name).join(', ')}</p>
          </div>
          
          ${resumeData.projects && resumeData.projects.length > 0 ? `
            <div class="section">
              <h3>Projects</h3>
              ${resumeData.projects.map(project => `
                <div class="item">
                  <div class="item-title">${project.name}</div>
                  <p>${project.description}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}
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
      
      setIsGenerating(false);
      toast.dismiss();
      toast.success('DOC downloaded successfully');
    } catch (error) {
      console.error('Error generating DOC:', error);
      setIsGenerating(false);
      toast.dismiss();
      toast.error('Failed to generate DOC. Please try again.');
    }
  };

  // Add responsive classes to the component
  return (
    <Card className="h-full bg-gray-100 border-none">
      <div className="p-4 flex justify-end gap-2 bg-white shadow-sm">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                onClick={downloadPDF} 
                disabled={isGenerating}
                className="text-xs sm:text-sm"
              >
                <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download</span> PDF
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
              <Button 
                variant="outline" 
                onClick={downloadDOC} 
                disabled={isGenerating}
                className="text-xs sm:text-sm"
              >
                <FileText className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download</span> DOC
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Download as Word document</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      <ScrollArea className="h-[calc(100vh-7rem)]">
        <div className="p-4 sm:p-8 flex justify-center">
          <div 
            ref={resumeRef} 
            className="shadow-lg bg-white resume-container"
            style={{
              width: '100%',
              maxWidth: '8.5in', // Letter size width
              minHeight: '11in',  // Letter size height - ensure this is just minimum
              padding: '0.5in',
              boxSizing: 'border-box'
            }}
          >
            <TemplateComponent resumeData={resumeData} />
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
};

export default ResumePreview;
