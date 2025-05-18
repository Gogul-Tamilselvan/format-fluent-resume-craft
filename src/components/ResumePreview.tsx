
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
      
      const originalElement = resumeRef.current;
      
      // Create a temporary clone for printing
      const printContent = originalElement.cloneNode(true) as HTMLDivElement;
      printContent.classList.add('printing');
      document.body.appendChild(printContent);
      
      // Add styles that will ensure the content is properly formatted for PDF
      const originalStyles = window.getComputedStyle(originalElement);
      printContent.style.width = '8.5in';
      printContent.style.margin = '0';
      printContent.style.padding = '0';
      printContent.style.backgroundColor = 'white';
      printContent.style.position = 'absolute';
      printContent.style.top = '-9999px';
      printContent.style.left = '-9999px';
      
      // Give the document time to apply styles
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Create PDF with letter size dimensions (8.5 x 11 inches)
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'in',
        format: 'letter',
        compress: true,
      });
      
      // Calculate the scaling factors
      const pdfWidth = 8.5;
      const pdfHeight = 11;
      
      // Capture the content at high quality
      const canvas = await html2canvas(printContent, {
        scale: 4, // Higher scale for better quality
        useCORS: true,
        allowTaint: true,
        backgroundColor: 'white',
        logging: false,
        windowWidth: printContent.scrollWidth,
        windowHeight: printContent.scrollHeight
      });
      
      // Remove the temporary element
      document.body.removeChild(printContent);
      
      // Calculate dimensions to fit content to page with proper scaling
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      let page = 1;
      
      // Add the first page
      pdf.addImage(
        canvas.toDataURL('image/jpeg', 1.0),
        'JPEG',
        0,
        0,
        imgWidth,
        imgHeight,
        undefined,
        'FAST'
      );
      heightLeft -= pdfHeight;
      position += pdfHeight;
      
      // Add additional pages if content exceeds one page
      while (heightLeft > 0) {
        pdf.addPage();
        pdf.addImage(
          canvas.toDataURL('image/jpeg', 1.0),
          'JPEG',
          0,
          -position, // Negative position to show the next part of the image
          imgWidth,
          imgHeight,
          undefined,
          'FAST'
        );
        heightLeft -= pdfHeight;
        position += pdfHeight;
        page++;
      }
      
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
              width: '8.5in',
              minHeight: '11in',
              height: 'auto',
              boxSizing: 'border-box',
              overflow: 'visible'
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
