 export type TranscodingStatus = 'pending' | 'processing' | 'completed' | 'failed';
 
 export interface Question {
   id: string;
   question: string;
   choices: { id: string; text: string }[];
   correctAnswer: string;
 }
 
 export interface Video {
   id: string;
   title: string;
   description: string | null;
   video_path: string | null;
   thumbnail_path: string | null;
   transcoding_status: TranscodingStatus;
   questions: Question[] | null;
   is_global: boolean;
   is_published: boolean;
   client_ids: string[];
   createdAt: string;
   updatedAt: string;
 }
 
 export interface VideoFormData {
   title: string;
   description: string;
   is_global: boolean;
   is_published: boolean;
   questions: Question[];
   client_ids: string[];
   video?: File;
   thumbnail?: File;
 }