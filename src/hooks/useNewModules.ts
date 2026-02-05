 import { useState, useCallback, useEffect } from "react";
 import { Module, ModuleFormData, ModuleStep } from "@/types/module.new";
 import { Video } from "@/types/video";
 import { Pdf } from "@/types/pdf";
 
 const STORAGE_KEY = "new_modules";
 
 function loadModules(): Module[] {
   try {
     const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    // Migrate existing modules to include thumbnail_path if missing
    const modules = JSON.parse(stored) as Module[];
    return modules.map(m => ({
      ...m,
      thumbnail_path: m.thumbnail_path ?? null,
    }));
   } catch {
     return [];
   }
 }
 
 function saveModules(modules: Module[]): void {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(modules));
 }
 
 function loadVideos(): Video[] {
   try {
     const stored = localStorage.getItem("videos");
     return stored ? JSON.parse(stored) : [];
   } catch {
     return [];
   }
 }
 
 function loadPdfs(): Pdf[] {
   try {
     const stored = localStorage.getItem("pdfs");
     return stored ? JSON.parse(stored) : [];
   } catch {
     return [];
   }
 }
 
 function seedExampleModules(): void {
   const existing = loadModules();
   if (existing.length > 0) return;
 
   const videos = loadVideos();
   const pdfs = loadPdfs();
   
   if (videos.length === 0 && pdfs.length === 0) return;
 
   const now = new Date().toISOString();
   const steps: ModuleStep[] = [];
   
   if (videos[0]) {
     steps.push({
       id: crypto.randomUUID(),
       order: 1,
       steppable_type: "Video",
       steppable_id: videos[0].id,
       content: videos[0],
     });
   }
   
   if (pdfs[0]) {
     steps.push({
       id: crypto.randomUUID(),
       order: 2,
       steppable_type: "Pdf",
       steppable_id: pdfs[0].id,
       content: pdfs[0],
     });
   }
 
   const exampleModules: Module[] = [
     {
       id: crypto.randomUUID(),
       title: "New Hire Safety Orientation",
       description: "Complete onboarding module for new employees covering essential safety topics.",
        thumbnail_path: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400",
       is_global: true,
       is_published: true,
       steps,
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
     {
       id: crypto.randomUUID(),
       title: "Warehouse Safety Certification",
       description: "Certification course for warehouse operations.",
        thumbnail_path: null,
       is_global: false,
       is_published: false,
       steps: [],
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
   ];
 
   saveModules(exampleModules);
 }
 
 export function useNewModules() {
   const [modules, setModules] = useState<Module[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     seedExampleModules();
     setModules(loadModules());
     setLoading(false);
   }, []);
 
   const resolveSteps = useCallback((stepData: { steppable_type: 'Video' | 'Pdf'; steppable_id: string }[]): ModuleStep[] => {
     const videos = loadVideos();
     const pdfs = loadPdfs();
     
     return stepData.map((step, index) => {
       const content = step.steppable_type === 'Video' 
         ? videos.find(v => v.id === step.steppable_id)
         : pdfs.find(p => p.id === step.steppable_id);
       
       return {
         id: crypto.randomUUID(),
         order: index + 1,
         steppable_type: step.steppable_type,
         steppable_id: step.steppable_id,
         content: content!,
       };
     }).filter(step => step.content);
   }, []);
 
   const createModule = useCallback((data: ModuleFormData): Module => {
     const now = new Date().toISOString();
     const newModule: Module = {
       id: crypto.randomUUID(),
       title: data.title,
       description: data.description || null,
      thumbnail_path: data.thumbnail_path || null,
       is_global: data.is_global,
       is_published: data.is_published,
       steps: resolveSteps(data.steps),
       client_ids: data.is_global ? [] : data.client_ids,
       createdAt: now,
       updatedAt: now,
     };
 
     const updated = [...loadModules(), newModule];
     saveModules(updated);
     setModules(updated);
     return newModule;
   }, [resolveSteps]);
 
   const updateModule = useCallback((id: string, data: Partial<ModuleFormData>): Module | null => {
     const existing = loadModules();
     const updated = existing.map((m) => {
       if (m.id === id) {
         return {
           ...m,
           ...data,
           steps: data.steps ? resolveSteps(data.steps) : m.steps,
           client_ids: data.is_global ? [] : (data.client_ids ?? m.client_ids),
           updatedAt: new Date().toISOString(),
         };
       }
       return m;
     });
 
     saveModules(updated);
     setModules(updated);
     return updated.find((m) => m.id === id) || null;
   }, [resolveSteps]);
 
   const deleteModule = useCallback((id: string): void => {
     const updated = loadModules().filter((m) => m.id !== id);
     saveModules(updated);
     setModules(updated);
   }, []);
 
   const getModule = useCallback((id: string): Module | undefined => {
     return modules.find((m) => m.id === id);
   }, [modules]);
 
   // Refresh steps to get latest content data
   const refreshModuleSteps = useCallback((id: string): void => {
     const existing = loadModules();
     const videos = loadVideos();
     const pdfs = loadPdfs();
     
     const updated = existing.map((m) => {
       if (m.id === id) {
         const refreshedSteps = m.steps.map(step => {
           const content = step.steppable_type === 'Video'
             ? videos.find(v => v.id === step.steppable_id)
             : pdfs.find(p => p.id === step.steppable_id);
           return { ...step, content: content! };
         }).filter(step => step.content);
         
         return { ...m, steps: refreshedSteps };
       }
       return m;
     });
     
     saveModules(updated);
     setModules(updated);
   }, []);
 
  const bulkUpdateModules = useCallback((ids: string[], data: Partial<Pick<Module, 'is_published' | 'is_global'>>): void => {
    const existing = loadModules();
    const updated = existing.map((m) => {
      if (ids.includes(m.id)) {
        return {
          ...m,
          ...data,
          client_ids: data.is_global ? [] : m.client_ids,
          updatedAt: new Date().toISOString(),
        };
      }
      return m;
    });
    saveModules(updated);
    setModules(updated);
  }, []);

  const bulkDeleteModules = useCallback((ids: string[]): void => {
    const updated = loadModules().filter((m) => !ids.includes(m.id));
    saveModules(updated);
    setModules(updated);
  }, []);

   return {
     modules,
     loading,
     createModule,
     updateModule,
     deleteModule,
     getModule,
     refreshModuleSteps,
    bulkUpdateModules,
    bulkDeleteModules,
   };
 }