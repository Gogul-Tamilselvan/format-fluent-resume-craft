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
      // Add a specific class for print styling
      resumeRef.current.classList.add('printing');
      
      // Wait for any fonts to load
      await document.fonts.ready;

      // Get container height to determine pagination
      const resumeContainer = resumeRef.current;
      const containerHeight = resumeContainer.scrollHeight;
      const pageHeight = 11 * 96; // 11 inches at 96 DPI
      const pageCount = Math.ceil(containerHeight / pageHeight);
      
      // Create PDF with appropriate dimensions
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'letter',
        compress: true, // Enable compression to reduce file size
        hotfixes: ['px_scaling']
      });

      // Optimize rendering settings
      const scale = 2; // Balance between quality and file size
      
      // For single-page resumes
      if (pageCount <= 1) {
        const canvas = await html2canvas(resumeContainer, {
          scale: scale,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
          onclone: (clonedDoc) => {
            const clonedResume = clonedDoc.querySelector('.printing') as HTMLElement;
            if (clonedResume) {
              clonedResume.style.padding = '0';
              clonedResume.style.margin = '0';
              clonedResume.style.border = 'none';
              clonedResume.style.width = '8.5in';
              clonedResume.style.minHeight = '11in';
            }
          }
        });
        
        const imgData = canvas.toDataURL('image/jpeg', 0.7); // Use JPEG with compression for smaller file size
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        const imgY = 0;
        
        pdf.addImage(imgData, 'JPEG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      } 
      // For multi-page resumes
      else {
        // Clone the original node for manipulation
        const originalNode = resumeContainer.cloneNode(true) as HTMLElement;
        originalNode.style.width = '8.5in';
        originalNode.style.backgroundColor = 'white';
        originalNode.style.position = 'absolute';
        originalNode.style.top = '0';
        originalNode.style.left = '0';
        originalNode.style.visibility = 'hidden';
        document.body.appendChild(originalNode);
        
        for (let i = 0; i < pageCount; i++) {
          if (i > 0) {
            pdf.addPage();
          }
          
          // Set the position to capture the right part of the content
          originalNode.style.top = `-${i * pageHeight}px`;
          
          const canvas = await html2canvas(originalNode, {
            scale: scale,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
            windowHeight: pageHeight,
            y: i * pageHeight
          });
          
          // Add each page to the PDF
          const imgData = canvas.toDataURL('image/jpeg', 0.7);
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = pdf.internal.pageSize.getHeight();
          const imgWidth = canvas.width;
          const imgHeight = canvas.height;
          const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
          const imgX = (pdfWidth - imgWidth * ratio) / 2;
          
          pdf.addImage(imgData, 'JPEG', imgX, 0, imgWidth * ratio, imgHeight * ratio);
        }
        
        document.body.removeChild(originalNode);
      }
      
      // Remove printing class
      resumeRef.current.classList.remove('printing');
      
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
              minHeight: '11in',  // Letter size height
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
