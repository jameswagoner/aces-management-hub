 import { Question } from './video';
 
 export interface Pdf {
   id: string;
   title: string;
   description: string | null;
   pdf_path: string;
   thumbnail_path: string | null;
   questions: Question[] | null;
   is_global: boolean;
   is_published: boolean;
   client_ids: string[];
   createdAt: string;
   updatedAt: string;
 }
 
 export interface PdfFormData {
   title: string;
   description: string;
   is_global: boolean;
   is_published: boolean;
   questions: Question[];
   client_ids: string[];
   pdf?: File;
   thumbnail?: File;
 }