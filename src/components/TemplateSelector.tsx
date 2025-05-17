
import React from 'react';
import { useResumeContext } from '@/context/ResumeContext';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const TemplateSelector: React.FC = () => {
  const { availableTemplates, selectedTemplate, setSelectedTemplate } = useResumeContext();
  
  // Group templates by category
  const templatesByCategory = availableTemplates.reduce<Record<string, typeof availableTemplates>>((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {});
  
  // Get unique categories
  const categories = Object.keys(templatesByCategory);
  
  return (
    <Card className="border-none shadow-none h-full">
      <CardContent className="p-2 sm:p-4">
        <h2 className="text-lg font-medium mb-3">Choose a Template</h2>
        
        <Tabs defaultValue={categories[0]}>
          <TabsList className="w-full mb-4 flex overflow-x-auto">
            {categories.map(category => (
              <TabsTrigger key={category} value={category} className="flex-1 py-1 px-2 sm:px-4 text-xs sm:text-sm">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {categories.map(category => (
            <TabsContent key={category} value={category} className="animate-fade-in">
              <ScrollArea className="h-[calc(100vh-12rem)]">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 pb-4">
                  {templatesByCategory[category].map(template => (
                    <div
                      key={template.id}
                      className={cn(
                        'border rounded-md cursor-pointer overflow-hidden transition-all',
                        selectedTemplate.id === template.id 
                          ? 'ring-2 ring-primary ring-offset-2'
                          : 'hover:border-primary/50'
                      )}
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <div className="aspect-[8.5/11] bg-gray-100 flex items-center justify-center">
                        {/* Template thumbnail - fallback content if no image */}
                        <div className="text-xs sm:text-sm text-gray-500 p-2 sm:p-4 text-center">
                          {template.name}
                        </div>
                      </div>
                      <div className="p-1 sm:p-2 bg-white border-t">
                        <div className="text-xs sm:text-sm font-medium truncate">{template.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TemplateSelector;
