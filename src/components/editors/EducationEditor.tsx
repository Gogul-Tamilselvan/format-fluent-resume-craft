
import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useResumeContext } from '@/context/ResumeContext';
import { Education } from '@/types/resume';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, ChevronUp, ChevronDown, X } from 'lucide-react';

const EducationEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { education } = resumeData;
  
  const [editingEdu, setEditingEdu] = useState<Education | null>(null);
  const [newAchievement, setNewAchievement] = useState('');
  
  const handleAdd = () => {
    const newEducation: Education = {
      id: uuidv4(),
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      achievements: [],
    };
    
    setEditingEdu(newEducation);
  };
  
  const handleEdit = (edu: Education) => {
    setEditingEdu({ ...edu });
  };
  
  const handleDelete = (id: string) => {
    const updatedEducation = education.filter(edu => edu.id !== id);
    updateSection('education', updatedEducation);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingEdu) return;
    
    const { name, value } = e.target;
    setEditingEdu({ ...editingEdu, [name]: value });
  };
  
  const handleAddAchievement = () => {
    if (!editingEdu || !newAchievement.trim()) return;
    
    setEditingEdu({
      ...editingEdu,
      achievements: [...(editingEdu.achievements || []), newAchievement.trim()],
    });
    setNewAchievement('');
  };
  
  const handleDeleteAchievement = (index: number) => {
    if (!editingEdu) return;
    
    const achievements = [...(editingEdu.achievements || [])];
    achievements.splice(index, 1);
    setEditingEdu({ ...editingEdu, achievements });
  };
  
  const handleSave = () => {
    if (!editingEdu) return;
    
    // Find if we're editing an existing item or adding a new one
    const existingIndex = education.findIndex(edu => edu.id === editingEdu.id);
    
    let updatedEducation;
    if (existingIndex >= 0) {
      // Update existing item
      updatedEducation = [...education];
      updatedEducation[existingIndex] = editingEdu;
    } else {
      // Add new item
      updatedEducation = [...education, editingEdu];
    }
    
    updateSection('education', updatedEducation);
    setEditingEdu(null);
  };
  
  const handleCancel = () => {
    setEditingEdu(null);
    setNewAchievement('');
  };
  
  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= education.length) return;
    
    const updatedEducation = [...education];
    const item = updatedEducation[index];
    updatedEducation.splice(index, 1);
    updatedEducation.splice(newIndex, 0, item);
    updateSection('education', updatedEducation);
  };
  
  return (
    <Card>
      <CardContent className="pt-6">
        {/* List of existing education */}
        {!editingEdu && (
          <>
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-medium">Education</h3>
              <Button onClick={handleAdd} variant="outline" size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" /> Add
              </Button>
            </div>
            
            <div className="space-y-4">
              {education.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No education added yet. Click "Add" to create your first education entry.
                </p>
              ) : (
                education.map((edu, index) => (
                  <div key={edu.id} className="flex items-start justify-between p-3 border rounded-md">
                    <div>
                      <div className="font-medium">{edu.degree || 'Untitled Degree'}</div>
                      <div className="text-sm text-muted-foreground">
                        {edu.institution}{edu.location ? ` • ${edu.location}` : ''}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {edu.startDate} - {edu.endDate}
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
                      
                      {index < education.length - 1 && (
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
                        onClick={() => handleEdit(edu)}
                        className="h-8 px-2"
                      >
                        Edit
                      </Button>
                      
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDelete(edu.id)}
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
        {editingEdu && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">{
              education.some(edu => edu.id === editingEdu.id) 
                ? 'Edit Education' 
                : 'Add Education'
            }</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <Input
                  id="institution"
                  name="institution"
                  value={editingEdu.institution}
                  onChange={handleChange}
                  placeholder="University or school name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="degree">Degree</Label>
                <Input
                  id="degree"
                  name="degree"
                  value={editingEdu.degree}
                  onChange={handleChange}
                  placeholder="Bachelor of Science, Master's, etc."
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fieldOfStudy">Field of Study (Optional)</Label>
                <Input
                  id="fieldOfStudy"
                  name="fieldOfStudy"
                  value={editingEdu.fieldOfStudy || ''}
                  onChange={handleChange}
                  placeholder="Computer Science, Business, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location (Optional)</Label>
                <Input
                  id="location"
                  name="location"
                  value={editingEdu.location || ''}
                  onChange={handleChange}
                  placeholder="City, State"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="month"
                  value={editingEdu.startDate}
                  onChange={handleChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type={editingEdu.endDate === 'Present' ? 'text' : 'month'}
                  value={editingEdu.endDate}
                  onChange={handleChange}
                  placeholder="Present"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="gpa">GPA (Optional)</Label>
                <Input
                  id="gpa"
                  name="gpa"
                  value={editingEdu.gpa || ''}
                  onChange={handleChange}
                  placeholder="3.8"
                />
              </div>
            </div>
            
            {/* Achievements section */}
            <div className="space-y-2">
              <Label>Achievements/Activities (Optional)</Label>
              
              <div className="pl-4 border-l-2 border-primary/20 space-y-2">
                {editingEdu.achievements && editingEdu.achievements.length > 0 ? (
                  editingEdu.achievements.map((achievement, index) => (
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
                    No achievements added yet. Add honors, awards, or notable activities.
                  </p>
                )}
              </div>
              
              <div className="flex gap-2">
                <Input
                  value={newAchievement}
                  onChange={e => setNewAchievement(e.target.value)}
                  placeholder="Add an achievement or activity"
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

export default EducationEditor;
