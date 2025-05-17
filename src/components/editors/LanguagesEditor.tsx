
import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useResumeContext } from '@/context/ResumeContext';
import { Language } from '@/types/resume';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

const proficiencyLevels = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'Native'
];

const LanguagesEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { languages = [] } = resumeData;
  
  const [editingLang, setEditingLang] = useState<Language | null>(null);
  
  const handleAdd = () => {
    const newLang: Language = {
      id: uuidv4(),
      name: '',
      proficiency: 'Intermediate',
    };
    
    setEditingLang(newLang);
  };
  
  const handleEdit = (lang: Language) => {
    setEditingLang({ ...lang });
  };
  
  const handleDelete = (id: string) => {
    const updatedLanguages = languages.filter(lang => lang.id !== id);
    updateSection('languages', updatedLanguages);
  };
  
  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingLang) return;
    setEditingLang({ ...editingLang, name: e.target.value });
  };
  
  const handleChangeProficiency = (value: string) => {
    if (!editingLang) return;
    setEditingLang({ ...editingLang, proficiency: value });
  };
  
  const handleSave = () => {
    if (!editingLang || !editingLang.name.trim()) return;
    
    // Find if we're editing an existing item or adding a new one
    const existingIndex = languages.findIndex(lang => lang.id === editingLang.id);
    
    let updatedLanguages;
    if (existingIndex >= 0) {
      // Update existing item
      updatedLanguages = [...languages];
      updatedLanguages[existingIndex] = editingLang;
    } else {
      // Add new item
      updatedLanguages = [...languages, editingLang];
    }
    
    updateSection('languages', updatedLanguages);
    setEditingLang(null);
  };
  
  const handleCancel = () => {
    setEditingLang(null);
  };
  
  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= languages.length) return;
    
    const updatedLanguages = [...languages];
    const item = updatedLanguages[index];
    updatedLanguages.splice(index, 1);
    updatedLanguages.splice(newIndex, 0, item);
    updateSection('languages', updatedLanguages);
  };
  
  return (
    <Card>
      <CardContent className="pt-6">
        {/* List of existing languages */}
        {!editingLang && (
          <>
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-medium">Languages</h3>
              <Button onClick={handleAdd} variant="outline" size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" /> Add
              </Button>
            </div>
            
            <div className="space-y-4">
              {languages.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No languages added yet. Click "Add" to showcase your language skills.
                </p>
              ) : (
                languages.map((lang, index) => (
                  <div key={lang.id} className="flex items-center justify-between p-3 border rounded-md">
                    <div>
                      <div className="font-medium">{lang.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {lang.proficiency}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {index > 0 && (
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => moveItem(index, 'up')}
                          className="h-8 w-8 p-0"
                        >
                          <ChevronUp className="h-4 w-4" />
                        </Button>
                      )}
                      
                      {index < languages.length - 1 && (
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => moveItem(index, 'down')}
                          className="h-8 w-8 p-0"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      )}
                      
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleEdit(lang)}
                        className="h-8 px-2"
                      >
                        Edit
                      </Button>
                      
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDelete(lang.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
        
        {/* Edit form */}
        {editingLang && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">{
              languages.some(lang => lang.id === editingLang.id) 
                ? 'Edit Language' 
                : 'Add Language'
            }</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Language Name</Label>
                <Input
                  id="name"
                  value={editingLang.name}
                  onChange={handleChangeName}
                  placeholder="English, Spanish, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="proficiency">Proficiency Level</Label>
                <Select 
                  value={editingLang.proficiency} 
                  onValueChange={handleChangeProficiency}
                >
                  <SelectTrigger id="proficiency" className="w-full">
                    <SelectValue placeholder="Select proficiency" />
                  </SelectTrigger>
                  <SelectContent>
                    {proficiencyLevels.map(level => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button 
                onClick={handleSave}
                disabled={!editingLang.name.trim()}
              >
                Save
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LanguagesEditor;
