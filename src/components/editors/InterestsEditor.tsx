
import React, { useState } from 'react';
import { useResumeContext } from '@/context/ResumeContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

const InterestsEditor: React.FC = () => {
  const { resumeData, updateSection } = useResumeContext();
  const { interests = [] } = resumeData;
  
  const [newInterest, setNewInterest] = useState('');
  
  const handleAddInterest = () => {
    if (!newInterest.trim()) return;
    
    const updatedInterests = [...interests, newInterest.trim()];
    updateSection('interests', updatedInterests);
    setNewInterest('');
  };
  
  const handleDeleteInterest = (index: number) => {
    const updatedInterests = [...interests];
    updatedInterests.splice(index, 1);
    updateSection('interests', updatedInterests);
  };
  
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Interests & Hobbies</h3>
          
          <div className="space-y-2">
            <Label htmlFor="newInterest">Add an Interest</Label>
            <div className="flex gap-2">
              <Input
                id="newInterest"
                value={newInterest}
                onChange={e => setNewInterest(e.target.value)}
                placeholder="Photography, Cooking, Reading, etc."
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddInterest();
                  }
                }}
              />
              <Button 
                onClick={handleAddInterest}
                disabled={!newInterest.trim()}
                type="button"
              >
                Add
              </Button>
            </div>
          </div>
          
          <div className="pt-4">
            <Label>Your Interests</Label>
            
            <div className="flex flex-wrap gap-2 mt-2">
              {interests.length === 0 ? (
                <p className="text-sm text-muted-foreground py-2">
                  No interests added yet. Add some hobbies or interests to showcase your personality.
                </p>
              ) : (
                interests.map((interest, index) => (
                  <Badge key={index} variant="outline" className="pl-3 pr-1 py-1.5 flex items-center gap-2">
                    {interest}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteInterest(index)}
                      className="h-4 w-4 p-0 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InterestsEditor;
