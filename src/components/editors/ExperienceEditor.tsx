
import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useResumeContext } from '@/context/ResumeContext';
import { WorkExperience } from '@/types/resume';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, ChevronUp, ChevronDown, X } from 'lucide-react';

const ExperienceEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { experience } = resumeData;
  
  const [editingExp, setEditingExp] = useState<WorkExperience | null>(null);
  const [newAchievement, setNewAchievement] = useState('');
  
  const handleAdd = () => {
    const newExperience: WorkExperience = {
      id: uuidv4(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
      achievements: [],
    };
    
    setEditingExp(newExperience);
  };
  
  const handleEdit = (exp: WorkExperience) => {
    setEditingExp({ ...exp });
  };
  
  const handleDelete = (id: string) => {
    const updatedExperience = experience.filter(exp => exp.id !== id);
    updateSection('experience', updatedExperience);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!editingExp) return;
    
    const { name, value } = e.target;
    setEditingExp({ ...editingExp, [name]: value });
  };
  
  const handleAddAchievement = () => {
    if (!editingExp || !newAchievement.trim()) return;
    
    setEditingExp({
      ...editingExp,
      achievements: [...(editingExp.achievements || []), newAchievement.trim()],
    });
    setNewAchievement('');
  };
  
  const handleDeleteAchievement = (index: number) => {
    if (!editingExp) return;
    
    const achievements = [...(editingExp.achievements || [])];
    achievements.splice(index, 1);
    setEditingExp({ ...editingExp, achievements });
  };
  
  const handleSave = () => {
    if (!editingExp) return;
    
    // Find if we're editing an existing item or adding a new one
    const existingIndex = experience.findIndex(exp => exp.id === editingExp.id);
    
    let updatedExperience;
    if (existingIndex >= 0) {
      // Update existing item
      updatedExperience = [...experience];
      updatedExperience[existingIndex] = editingExp;
    } else {
      // Add new item
      updatedExperience = [...experience, editingExp];
    }
    
    updateSection('experience', updatedExperience);
    setEditingExp(null);
  };
  
  const handleCancel = () => {
    setEditingExp(null);
    setNewAchievement('');
  };
  
  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= experience.length) return;
    
    const updatedExperience = [...experience];
    const item = updatedExperience[index];
    updatedExperience.splice(index, 1);
    updatedExperience.splice(newIndex, 0, item);
    updateSection('experience', updatedExperience);
  };
  
  return (
    <Card>
      <CardContent className="pt-6">
        {/* List of existing experiences */}
        {!editingExp && (
          <>
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-medium">Work Experience</h3>
              <Button onClick={handleAdd} variant="outline" size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" /> Add
              </Button>
            </div>
            
            <div className="space-y-4">
              {experience.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No work experience added yet. Click "Add" to create your first work experience entry.
                </p>
              ) : (
                experience.map((exp, index) => (
                  <div key={exp.id} className="flex items-start justify-between p-3 border rounded-md">
                    <div>
                      <div className="font-medium">{exp.position || 'Untitled Position'}</div>
                      <div className="text-sm text-muted-foreground">
                        {exp.company}{exp.location ? ` • ${exp.location}` : ''}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {exp.startDate} - {exp.endDate}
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
                      
                      {index < experience.length - 1 && (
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
                        onClick={() => handleEdit(exp)}
                        className="h-8 px-2"
                      >
                        Edit
                      </Button>
                      
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDelete(exp.id)}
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
        {editingExp && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">{
              experience.some(exp => exp.id === editingExp.id) 
                ? 'Edit Work Experience' 
                : 'Add Work Experience'
            }</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  name="company"
                  value={editingExp.company}
                  onChange={handleChange}
                  placeholder="Company name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  name="position"
                  value={editingExp.position}
                  onChange={handleChange}
                  placeholder="Your job title"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location (Optional)</Label>
                <Input
                  id="location"
                  name="location"
                  value={editingExp.location || ''}
                  onChange={handleChange}
                  placeholder="City, State"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="month"
                  value={editingExp.startDate}
                  onChange={handleChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type={editingExp.endDate === 'Present' ? 'text' : 'month'}
                  value={editingExp.endDate}
                  onChange={handleChange}
                  placeholder="Present"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={editingExp.description}
                onChange={handleChange}
                rows={3}
                placeholder="Brief description of your role and responsibilities"
              />
            </div>
            
            {/* Achievements section */}
            <div className="space-y-2">
              <Label>Key Achievements</Label>
              
              <div className="pl-4 border-l-2 border-primary/20 space-y-2">
                {editingExp.achievements && editingExp.achievements.length > 0 ? (
                  editingExp.achievements.map((achievement, index) => (
                    <div key={index} className="flex gap-2 items-start">
                      <div className="flex-1 bg-muted p-2 text-sm rounded">
                        {achievement}
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDeleteAchievement(index)}
                        className="h-9 w-9 p-0 text-destructive hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground py-2">
                    No achievements added yet. Add key accomplishments to highlight your impact.
                  </p>
                )}
              </div>
              
              <div className="flex gap-2">
                <Input
                  value={newAchievement}
                  onChange={e => setNewAchievement(e.target.value)}
                  placeholder="Add an achievement"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddAchievement();
                    }
                  }}
                />
                <Button 
                  onClick={handleAddAchievement}
                  disabled={!newAchievement.trim()}
                  type="button"
                >
                  Add
                </Button>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                Save
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ExperienceEditor;
