
import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useResumeContext } from '@/context/ResumeContext';
import { Certification } from '@/types/resume';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

const CertificationsEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { certifications = [] } = resumeData;
  
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  
  const handleAdd = () => {
    const newCert: Certification = {
      id: uuidv4(),
      name: '',
      issuer: '',
      date: '',
      expiryDate: '',
      url: '',
    };
    
    setEditingCert(newCert);
  };
  
  const handleEdit = (cert: Certification) => {
    setEditingCert({ ...cert });
  };
  
  const handleDelete = (id: string) => {
    const updatedCertifications = certifications.filter(cert => cert.id !== id);
    updateSection('certifications', updatedCertifications);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingCert) return;
    
    const { name, value } = e.target;
    setEditingCert({ ...editingCert, [name]: value });
  };
  
  const handleSave = () => {
    if (!editingCert) return;
    
    // Find if we're editing an existing item or adding a new one
    const existingIndex = certifications.findIndex(cert => cert.id === editingCert.id);
    
    let updatedCertifications;
    if (existingIndex >= 0) {
      // Update existing item
      updatedCertifications = [...certifications];
      updatedCertifications[existingIndex] = editingCert;
    } else {
      // Add new item
      updatedCertifications = [...certifications, editingCert];
    }
    
    updateSection('certifications', updatedCertifications);
    setEditingCert(null);
  };
  
  const handleCancel = () => {
    setEditingCert(null);
  };
  
  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= certifications.length) return;
    
    const updatedCertifications = [...certifications];
    const item = updatedCertifications[index];
    updatedCertifications.splice(index, 1);
    updatedCertifications.splice(newIndex, 0, item);
    updateSection('certifications', updatedCertifications);
  };
  
  return (
    <Card>
      <CardContent className="pt-6">
        {/* List of existing certifications */}
        {!editingCert && (
          <>
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-medium">Certifications</h3>
              <Button onClick={handleAdd} variant="outline" size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" /> Add
              </Button>
            </div>
            
            <div className="space-y-4">
              {certifications.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No certifications added yet. Click "Add" to showcase your certifications.
                </p>
              ) : (
                certifications.map((cert, index) => (
                  <div key={cert.id} className="flex items-start justify-between p-3 border rounded-md">
                    <div>
                      <div className="font-medium">{cert.name || 'Untitled Certification'}</div>
                      <div className="text-sm text-muted-foreground">
                        {cert.issuer}{cert.date ? ` • ${cert.date}` : ''}
                        {cert.expiryDate ? ` to ${cert.expiryDate}` : ''}
                      </div>
                      {cert.url && (
                        <div className="text-xs text-primary mt-1">
                          {cert.url}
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
                      
                      {index < certifications.length - 1 && (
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
                        onClick={() => handleEdit(cert)}
                        className="h-8 px-2"
                      >
                        Edit
                      </Button>
                      
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDelete(cert.id)}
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
        {editingCert && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">{
              certifications.some(cert => cert.id === editingCert.id) 
                ? 'Edit Certification' 
                : 'Add Certification'
            }</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Certification Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={editingCert.name}
                  onChange={handleChange}
                  placeholder="AWS Certified Solutions Architect"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="issuer">Issuing Organization</Label>
                <Input
                  id="issuer"
                  name="issuer"
                  value={editingCert.issuer}
                  onChange={handleChange}
                  placeholder="Amazon Web Services"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Issue Date</Label>
                <Input
                  id="date"
                  name="date"
                  type="month"
                  value={editingCert.date}
                  onChange={handleChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date (Optional)</Label>
                <Input
                  id="expiryDate"
                  name="expiryDate"
                  type="month"
                  value={editingCert.expiryDate || ''}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="url">Certification URL (Optional)</Label>
              <Input
                id="url"
                name="url"
                value={editingCert.url || ''}
                onChange={handleChange}
                placeholder="https://www.credential-url.com"
              />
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

export default CertificationsEditor;
