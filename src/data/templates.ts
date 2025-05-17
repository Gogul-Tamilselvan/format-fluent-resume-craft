
import { ResumeTemplate } from '@/types/resume';
import ModernTemplate from '@/components/templates/ModernTemplate';
import MinimalTemplate from '@/components/templates/MinimalTemplate';
import ProfessionalTemplate from '@/components/templates/ProfessionalTemplate';
import CreativeTemplate from '@/components/templates/CreativeTemplate';

export const templates: ResumeTemplate[] = [
  {
    id: 'modern',
    name: 'Modern',
    thumbnail: '/modern-template-thumb.png',
    category: 'Modern',
    component: ModernTemplate
  },
  {
    id: 'minimal',
    name: 'Minimal',
    thumbnail: '/minimal-template-thumb.png',
    category: 'Simple',
    component: MinimalTemplate
  },
  {
    id: 'professional',
    name: 'Professional',
    thumbnail: '/professional-template-thumb.png',
    category: 'Professional',
    component: ProfessionalTemplate
  },
  {
    id: 'creative',
    name: 'Creative',
    thumbnail: '/creative-template-thumb.png',
    category: 'Creative',
    component: CreativeTemplate
  }
];
