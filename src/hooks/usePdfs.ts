 import { useState, useCallback, useEffect } from "react";
 import { Pdf, PdfFormData } from "@/types/pdf";
 
 const STORAGE_KEY = "pdfs";
 
 function loadPdfs(): Pdf[] {
   try {
     const stored = localStorage.getItem(STORAGE_KEY);
     return stored ? JSON.parse(stored) : [];
   } catch {
     return [];
   }
 }
 
 function savePdfs(pdfs: Pdf[]): void {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(pdfs));
 }
 
 function seedExamplePdfs(): void {
   const existing = loadPdfs();
   if (existing.length > 0) return;
 
   const now = new Date().toISOString();
   const examplePdfs: Pdf[] = [
     {
       id: crypto.randomUUID(),
       title: "PPE Selection Guide",
       description: "How to choose the right personal protective equipment for various hazards.",
       pdf_path: "/pdfs/ppe-guide.pdf",
       thumbnail_path: "/placeholder.svg",
       questions: [
         {
           id: crypto.randomUUID(),
           question: "When should you wear safety glasses?",
           choices: [
             { id: "1", text: "Only when working with chemicals" },
             { id: "2", text: "Whenever there is risk of eye injury" },
             { id: "3", text: "Only outdoors" },
           ],
           correctAnswer: "2",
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
       title: "Emergency Evacuation Procedures",
       description: "Step-by-step guide for emergency evacuations.",
       pdf_path: "/pdfs/evacuation.pdf",
       thumbnail_path: "/placeholder.svg",
       questions: null,
       is_global: true,
       is_published: true,
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
     {
       id: crypto.randomUUID(),
       title: "Lockout/Tagout Manual",
       description: "Energy control procedures for maintenance.",
       pdf_path: "/pdfs/loto.pdf",
       thumbnail_path: null,
       questions: null,
       is_global: false,
       is_published: false,
       client_ids: [],
       createdAt: now,
       updatedAt: now,
     },
   ];
 
   savePdfs(examplePdfs);
 }
 
 export function usePdfs() {
   const [pdfs, setPdfs] = useState<Pdf[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     seedExamplePdfs();
     setPdfs(loadPdfs());
     setLoading(false);
   }, []);
 
   const createPdf = useCallback((data: PdfFormData): Pdf => {
     const now = new Date().toISOString();
     const newPdf: Pdf = {
       id: crypto.randomUUID(),
       title: data.title,
       description: data.description || null,
       pdf_path: data.pdf ? `/pdfs/${data.pdf.name}` : "/pdfs/placeholder.pdf",
       thumbnail_path: data.thumbnail ? `/thumbnails/${data.thumbnail.name}` : null,
       questions: data.questions.length > 0 ? data.questions : null,
       is_global: data.is_global,
       is_published: data.is_published,
       client_ids: data.is_global ? [] : data.client_ids,
       createdAt: now,
       updatedAt: now,
     };
 
     const updated = [...loadPdfs(), newPdf];
     savePdfs(updated);
     setPdfs(updated);
     return newPdf;
   }, []);
 
   const updatePdf = useCallback((id: string, data: Partial<PdfFormData>): Pdf | null => {
     const existing = loadPdfs();
     const updated = existing.map((p) => {
       if (p.id === id) {
         return {
           ...p,
           ...data,
           client_ids: data.is_global ? [] : (data.client_ids ?? p.client_ids),
           updatedAt: new Date().toISOString(),
         };
       }
       return p;
     });
 
     savePdfs(updated);
     setPdfs(updated);
     return updated.find((p) => p.id === id) || null;
   }, []);
 
   const deletePdf = useCallback((id: string): void => {
     const updated = loadPdfs().filter((p) => p.id !== id);
     savePdfs(updated);
     setPdfs(updated);
   }, []);
 
   const getPdf = useCallback((id: string): Pdf | undefined => {
     return pdfs.find((p) => p.id === id);
   }, [pdfs]);
 
  const bulkUpdatePdfs = useCallback((ids: string[], data: Partial<Pick<Pdf, 'is_published' | 'is_global'>>): void => {
    const existing = loadPdfs();
    const updated = existing.map((p) => {
      if (ids.includes(p.id)) {
        return {
          ...p,
          ...data,
          client_ids: data.is_global ? [] : p.client_ids,
          updatedAt: new Date().toISOString(),
        };
      }
      return p;
    });
    savePdfs(updated);
    setPdfs(updated);
  }, []);

  const bulkDeletePdfs = useCallback((ids: string[]): void => {
    const updated = loadPdfs().filter((p) => !ids.includes(p.id));
    savePdfs(updated);
    setPdfs(updated);
  }, []);

   return {
     pdfs,
     loading,
     createPdf,
     updatePdf,
     deletePdf,
     getPdf,
    bulkUpdatePdfs,
    bulkDeletePdfs,
   };
 }