
import { ResumeTemplate } from '@/types/resume';
import ModernTemplate from '@/components/templates/ModernTemplate';
import MinimalTemplate from '@/components/templates/MinimalTemplate';
import ProfessionalTemplate from '@/components/templates/ProfessionalTemplate';
import CreativeTemplate from '@/components/templates/CreativeTemplate';
import SimpleTemplate from '@/components/templates/SimpleTemplate';
import ClassicTemplate from '@/components/templates/ClassicTemplate';
import ExecutiveTemplate from '@/components/templates/ExecutiveTemplate';
import CompactTemplate from '@/components/templates/CompactTemplate';
import ChronologicalTemplate from '@/components/templates/ChronologicalTemplate';
import TechnicalTemplate from '@/components/templates/TechnicalTemplate';
import VibrantTemplate from '@/components/templates/VibrantTemplate';
import ModernColorTemplate from '@/components/templates/ModernColorTemplate';
import GradientTemplate from '@/components/templates/GradientTemplate';
import TwoColumnTemplate from '@/components/templates/TwoColumnTemplate';
import BlueSidebarTemplate from '@/components/templates/BlueSidebarTemplate';

export const templates: ResumeTemplate[] = [
  {
    id: 'blue-sidebar',
    name: 'Blue Sidebar',
    thumbnail: '/blue-sidebar-template-thumb.png',
    category: 'Modern',
    component: BlueSidebarTemplate
  },
  {
    id: 'modern',
    name: 'Modern',
    thumbnail: '/modern-template-thumb.png',
    category: 'Modern',
    component: ModernTemplate
  },
  {
    id: 'vibrant',
    name: 'Vibrant',
    thumbnail: '/vibrant-template-thumb.png',
    category: 'Creative',
    component: VibrantTemplate
  },
  {
    id: 'gradient',
    name: 'Gradient',
    thumbnail: '/gradient-template-thumb.png',
    category: 'Creative',
    component: GradientTemplate
  },
  {
    id: 'two-column',
    name: 'Two Column',
    thumbnail: '/two-column-template-thumb.png',
    category: 'Modern',
    component: TwoColumnTemplate
  },
  {
    id: 'modern-color',
    name: 'Modern Color',
    thumbnail: '/modern-color-template-thumb.png',
    category: 'Modern',
    component: ModernColorTemplate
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
  },
  {
    id: 'simple',
    name: 'Simple',
    thumbnail: '/simple-template-thumb.png',
    category: 'Simple',
    component: SimpleTemplate
  },
  {
    id: 'classic',
    name: 'Classic',
    thumbnail: '/classic-template-thumb.png',
    category: 'Professional',
    component: ClassicTemplate
  },
  {
    id: 'executive',
    name: 'Executive',
    thumbnail: '/executive-template-thumb.png',
    category: 'Professional',
    component: ExecutiveTemplate
  },
  {
    id: 'compact',
    name: 'Compact',
    thumbnail: '/compact-template-thumb.png',
    category: 'Simple',
    component: CompactTemplate
  },
  {
    id: 'chronological',
    name: 'Chronological',
    thumbnail: '/chronological-template-thumb.png',
    category: 'Modern',
    component: ChronologicalTemplate
  },
  {
    id: 'technical',
    name: 'Technical',
    thumbnail: '/technical-template-thumb.png',
    category: 'Creative',
    component: TechnicalTemplate
  }
];
