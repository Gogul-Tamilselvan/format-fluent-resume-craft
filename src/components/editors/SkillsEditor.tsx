
import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useResumeContext } from '@/context/ResumeContext';
import { Skill } from '@/types/resume';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { PlusCircle, Trash2, Pencil, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const SkillsEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { skills } = resumeData;
  
  const [name, setName] = useState('');
  const [level, setLevel] = useState(3);
  const [category, setCategory] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Group skills by category
  const skillsByCategory = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const cat = skill.category || 'Uncategorized';
    if (!acc[cat]) {
      acc[cat] = [];
    }
    acc[cat].push(skill);
    return acc;
  }, {});

  const handleAddSkill = () => {
    if (!name.trim()) return;

    const newSkill: Skill = {
      id: editingId || uuidv4(),
      name: name.trim(),
      level,
      category: category.trim() || undefined,
    };

    let updatedSkills;
    if (editingId) {
      // Update existing skill
      updatedSkills = skills.map(skill => 
        skill.id === editingId ? newSkill : skill
      );
    } else {
      // Add new skill
      updatedSkills = [...skills, newSkill];
    }

    updateSection('skills', updatedSkills);
    resetForm();
  };

  const handleEditSkill = (skill: Skill) => {
    setName(skill.name);
    setLevel(skill.level || 3);
    setCategory(skill.category || '');
    setEditingId(skill.id);
  };

  const handleDeleteSkill = (id: string) => {
    const updatedSkills = skills.filter(skill => skill.id !== id);
    updateSection('skills', updatedSkills);
  };

  const resetForm = () => {
    setName('');
    setLevel(3);
    setCategory('');
    setEditingId(null);
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-4">Add Skills</h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Skill Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="JavaScript, Project Management, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category (Optional)</Label>
                <Input
                  id="category"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  placeholder="Programming, Soft Skills, etc."
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="level">Proficiency Level</Label>
                <span className="text-sm text-muted-foreground">
                  {level === 1 && 'Beginner'}
                  {level === 2 && 'Basic'}
                  {level === 3 && 'Intermediate'}
                  {level === 4 && 'Advanced'}
                  {level === 5 && 'Expert'}
                </span>
              </div>
              <Slider
                id="level"
                value={[level]}
                min={1}
                max={5}
                step={1}
                onValueChange={values => setLevel(values[0])}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              {editingId && (
                <Button variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
              
              <Button onClick={handleAddSkill}>
                {editingId ? 'Update Skill' : 'Add Skill'}
              </Button>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-medium mb-2">Your Skills</h3>
          
          {skills.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No skills added yet. Add skills above to showcase your expertise.
            </p>
          ) : (
            Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <div key={category} className="mb-4">
                <h4 className="text-sm font-medium mb-2 text-muted-foreground">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map(skill => (
                    <Badge 
                      key={skill.id}
                      variant="outline"
                      className="py-1.5 flex items-center gap-1 group"
                    >
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="text-xs text-muted-foreground ml-1">
                          {Array(5).fill(0).map((_, i) => (
                            <span key={i} className={`inline-block w-1 h-1 mx-0.5 rounded-full ${i < skill.level! ? 'bg-primary' : 'bg-muted'}`} />
                          ))}
                        </span>
                      )}
                      
                      <div className="flex items-center ml-1 gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEditSkill(skill)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button 
                          onClick={() => handleDeleteSkill(skill.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </Badge>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SkillsEditor;
