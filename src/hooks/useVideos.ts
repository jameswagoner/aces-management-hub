 import { useState, useCallback, useEffect } from "react";
 import { Video, VideoFormData, TranscodingStatus } from "@/types/video";
 
 const STORAGE_KEY = "videos";
 
 function loadVideos(): Video[] {
   try {
     const stored = localStorage.getItem(STORAGE_KEY);
     return stored ? JSON.parse(stored) : [];
   } catch {
     return [];
   }
 }
 
 function saveVideos(videos: Video[]): void {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(videos));
 }
 
 function seedExampleVideos(): void {
   const existing = loadVideos();
   if (existing.length > 0) return;
 
   const now = new Date().toISOString();
   const exampleVideos: Video[] = [
     {
       id: crypto.randomUUID(),
       title: "Forklift Operation Basics",
       description: "Essential training for safe forklift operation in warehouse environments.",
       video_path: "/videos/forklift.mp4",
       thumbnail_path: "/placeholder.svg",
       transcoding_status: "completed",
       questions: [
         {
           id: crypto.randomUUID(),
           question: "What should you do before operating a forklift?",
           choices: [
             { id: "1", text: "Perform a pre-operation inspection" },
             { id: "2", text: "Skip the inspection to save time" },
             { id: "3", text: "Ask a coworker to do it" },
           ],
           correctAnswer: "1",
         },
       ],
       is_global: true,
       is_published: true,
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
     {
       id: crypto.randomUUID(),
       title: "Chemical Spill Response",
       description: "Procedures for handling chemical spills safely.",
       video_path: null,
       thumbnail_path: "/placeholder.svg",
       transcoding_status: "processing",
       questions: null,
       is_global: false,
       is_published: false,
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
     {
       id: crypto.randomUUID(),
       title: "Arc Flash Awareness",
       description: "Understanding electrical arc flash hazards.",
       video_path: null,
       thumbnail_path: "/placeholder.svg",
       transcoding_status: "failed",
       questions: null,
       is_global: true,
       is_published: false,
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
   ];
 
   saveVideos(exampleVideos);
 }
 
 export function useVideos() {
   const [videos, setVideos] = useState<Video[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     seedExampleVideos();
     setVideos(loadVideos());
     setLoading(false);
   }, []);
 
   const createVideo = useCallback((data: VideoFormData): Video => {
     const now = new Date().toISOString();
     const newVideo: Video = {
       id: crypto.randomUUID(),
       title: data.title,
       description: data.description || null,
       video_path: data.video ? `/videos/${data.video.name}` : null,
       thumbnail_path: data.thumbnail ? `/thumbnails/${data.thumbnail.name}` : null,
       transcoding_status: data.video ? "pending" : "pending",
       questions: data.questions.length > 0 ? data.questions : null,
       is_global: data.is_global,
       is_published: data.is_published,
       client_ids: data.is_global ? [] : data.client_ids,
       createdAt: now,
       updatedAt: now,
     };
 
     const updated = [...loadVideos(), newVideo];
     saveVideos(updated);
     setVideos(updated);
     return newVideo;
   }, []);
 
   const updateVideo = useCallback((id: string, data: Partial<VideoFormData>): Video | null => {
     const existing = loadVideos();
     const updated = existing.map((v) => {
       if (v.id === id) {
         return {
           ...v,
           ...data,
           client_ids: data.is_global ? [] : (data.client_ids ?? v.client_ids),
           updatedAt: new Date().toISOString(),
         };
       }
       return v;
     });
 
     saveVideos(updated);
     setVideos(updated);
     return updated.find((v) => v.id === id) || null;
   }, []);
 
   const deleteVideo = useCallback((id: string): void => {
     const updated = loadVideos().filter((v) => v.id !== id);
     saveVideos(updated);
     setVideos(updated);
   }, []);
 
   const retryTranscoding = useCallback((id: string): void => {
     const existing = loadVideos();
     const updated = existing.map((v) => {
       if (v.id === id) {
         return { ...v, transcoding_status: "pending" as TranscodingStatus, updatedAt: new Date().toISOString() };
       }
       return v;
     });
     saveVideos(updated);
     setVideos(updated);
   }, []);
 
   const getVideo = useCallback((id: string): Video | undefined => {
     return videos.find((v) => v.id === id);
   }, [videos]);
 
  const bulkUpdateVideos = useCallback((ids: string[], data: Partial<Pick<Video, 'is_published' | 'is_global'>>): void => {
    const existing = loadVideos();
    const updated = existing.map((v) => {
      if (ids.includes(v.id)) {
        return {
          ...v,
          ...data,
          client_ids: data.is_global ? [] : v.client_ids,
          updatedAt: new Date().toISOString(),
        };
      }
      return v;
    });
    saveVideos(updated);
    setVideos(updated);
  }, []);

  const bulkDeleteVideos = useCallback((ids: string[]): void => {
    const updated = loadVideos().filter((v) => !ids.includes(v.id));
    saveVideos(updated);
    setVideos(updated);
  }, []);

   return {
     videos,
     loading,
     createVideo,
     updateVideo,
     deleteVideo,
     retryTranscoding,
     getVideo,
    bulkUpdateVideos,
    bulkDeleteVideos,
   };
 }