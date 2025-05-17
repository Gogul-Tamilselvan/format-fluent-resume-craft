
import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useResumeContext } from '@/context/ResumeContext';
import { Project } from '@/types/resume';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Trash2, ChevronUp, ChevronDown, X } from 'lucide-react';

const ProjectsEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { projects = [] } = resumeData;
  
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [newTech, setNewTech] = useState('');
  
  const handleAdd = () => {
    const newProject: Project = {
      id: uuidv4(),
      name: '',
      description: '',
      url: '',
      technologies: [],
      startDate: '',
      endDate: '',
    };
    
    setEditingProject(newProject);
  };
  
  const handleEdit = (project: Project) => {
    setEditingProject({ ...project });
  };
  
  const handleDelete = (id: string) => {
    const updatedProjects = projects.filter(project => project.id !== id);
    updateSection('projects', updatedProjects);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!editingProject) return;
    
    const { name, value } = e.target;
    setEditingProject({ ...editingProject, [name]: value });
  };
  
  const handleAddTech = () => {
    if (!editingProject || !newTech.trim()) return;
    
    setEditingProject({
      ...editingProject,
      technologies: [...(editingProject.technologies || []), newTech.trim()],
    });
    setNewTech('');
  };
  
  const handleDeleteTech = (index: number) => {
    if (!editingProject) return;
    
    const technologies = [...(editingProject.technologies || [])];
    technologies.splice(index, 1);
    setEditingProject({ ...editingProject, technologies });
  };
  
  const handleSave = () => {
    if (!editingProject) return;
    
    // Find if we're editing an existing item or adding a new one
    const existingIndex = projects.findIndex(project => project.id === editingProject.id);
    
    let updatedProjects;
    if (existingIndex >= 0) {
      // Update existing item
      updatedProjects = [...projects];
      updatedProjects[existingIndex] = editingProject;
    } else {
      // Add new item
      updatedProjects = [...projects, editingProject];
    }
    
    updateSection('projects', updatedProjects);
    setEditingProject(null);
  };
  
  const handleCancel = () => {
    setEditingProject(null);
    setNewTech('');
  };
  
  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= projects.length) return;
    
    const updatedProjects = [...projects];
    const item = updatedProjects[index];
    updatedProjects.splice(index, 1);
    updatedProjects.splice(newIndex, 0, item);
    updateSection('projects', updatedProjects);
  };
  
  return (
    <Card>
      <CardContent className="pt-6">
        {/* List of existing projects */}
        {!editingProject && (
          <>
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-medium">Projects</h3>
              <Button onClick={handleAdd} variant="outline" size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" /> Add
              </Button>
            </div>
            
            <div className="space-y-4">
              {projects.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No projects added yet. Click "Add" to showcase your projects.
                </p>
              ) : (
                projects.map((project, index) => (
                  <div key={project.id} className="flex items-start justify-between p-3 border rounded-md">
                    <div>
                      <div className="font-medium">{project.name || 'Untitled Project'}</div>
                      <div className="text-sm text-muted-foreground line-clamp-2">
                        {project.description}
                      </div>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.technologies.map((tech, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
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
                      
                      {index < projects.length - 1 && (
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
                        onClick={() => handleEdit(project)}
                        className="h-8 px-2"
                      >
                        Edit
                      </Button>
                      
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDelete(project.id)}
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
        {editingProject && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">{
              projects.some(project => project.id === editingProject.id) 
                ? 'Edit Project' 
                : 'Add Project'
            }</h3>
            
            <div className="space-y-2">
              <Label htmlFor="name">Project Name</Label>
              <Input
                id="name"
                name="name"
                value={editingProject.name}
                onChange={handleChange}
                placeholder="Project name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={editingProject.description}
                onChange={handleChange}
                rows={3}
                placeholder="Brief description of the project"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="url">URL (Optional)</Label>
              <Input
                id="url"
                name="url"
                value={editingProject.url || ''}
                onChange={handleChange}
                placeholder="Project URL or GitHub link"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date (Optional)</Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="month"
                  value={editingProject.startDate || ''}
                  onChange={handleChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date (Optional)</Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type={editingProject.endDate === 'Present' ? 'text' : 'month'}
                  value={editingProject.endDate || ''}
                  onChange={handleChange}
                  placeholder="Present"
                />
              </div>
            </div>
            
            {/* Technologies section */}
            <div className="space-y-2">
              <Label>Technologies Used</Label>
              
              <div className="flex flex-wrap gap-1 mb-2">
                {editingProject.technologies && editingProject.technologies.length > 0 ? (
                  editingProject.technologies.map((tech, index) => (
                    <Badge key={index} variant="secondary" className="pl-2 pr-1 py-1 flex items-center gap-1">
                      {tech}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteTech(index)}
                        className="h-4 w-4 p-0 ml-1 text-muted-foreground hover:text-destructive rounded-full"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground py-2 w-full">
                    No technologies added yet. Add key technologies used in this project.
                  </p>
                )}
              </div>
              
              <div className="flex gap-2">
                <Input
                  value={newTech}
                  onChange={e => setNewTech(e.target.value)}
                  placeholder="Add a technology (React, Node.js, etc.)"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTech();
                    }
                  }}
                />
                <Button 
                  onClick={handleAddTech}
                  disabled={!newTech.trim()}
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

export default ProjectsEditor;
