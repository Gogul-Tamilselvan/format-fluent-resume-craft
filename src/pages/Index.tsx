
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ResumeProvider } from '@/context/ResumeContext';
import ResumeEditor from '@/components/ResumeEditor';
import ResumePreview from '@/components/ResumePreview';
import TemplateSelector from '@/components/TemplateSelector';
import ImportExport from '@/components/ImportExport';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';

const Index = () => {
  const [activeTab, setActiveTab] = useState<string>('edit');

  return (
    <ResumeProvider>
      <div className="bg-gray-50 min-h-screen">
        {/* Header */}
        <header className="bg-white border-b shadow-sm">
          <div className="container mx-auto flex items-center justify-between h-14 sm:h-16 px-2 sm:px-4">
            <div className="flex items-center">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-primary mr-1 sm:mr-2" />
              <h1 className="text-lg sm:text-xl font-bold">Resume Builder</h1>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <ImportExport />
              <Button size="sm" className="text-xs sm:text-sm">
                Create New
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-2 sm:px-4 py-3 sm:py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex items-center justify-between mb-3 sm:mb-6">
              <TabsList>
                <TabsTrigger value="edit">Edit</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
              </TabsList>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
              <TabsContent value="edit" className="mt-0">
                <ResumeEditor />
              </TabsContent>
              
              <TabsContent value="templates" className="mt-0 animate-fade-in">
                <TemplateSelector />
              </TabsContent>

              {/* Preview panel - always visible */}
              <div className="col-span-1 mt-3 lg:mt-0">
                <ResumePreview />
              </div>
            </div>
          </Tabs>
        </main>
      </div>
    </ResumeProvider>
  );
};

export default Index;
