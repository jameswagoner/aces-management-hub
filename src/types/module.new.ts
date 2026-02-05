 import { Video } from './video';
 import { Pdf } from './pdf';
 
 export interface ModuleStep {
   id: string;
   order: number;
   steppable_type: 'Video' | 'Pdf';
   steppable_id: string;
   content: Video | Pdf;
 }
 
 export interface Module {
   id: string;
   title: string;
   description: string | null;
  thumbnail_path: string | null;
   is_global: boolean;
   is_published: boolean;
   steps: ModuleStep[];
   client_ids: string[];
   createdAt: string;
   updatedAt: string;
 }
 
 export interface ModuleFormData {
   title: string;
   description: string;
  thumbnail_path?: string;
   is_global: boolean;
   is_published: boolean;
   steps: { steppable_type: 'Video' | 'Pdf'; steppable_id: string }[];
   client_ids: string[];
  thumbnail?: File;
 }