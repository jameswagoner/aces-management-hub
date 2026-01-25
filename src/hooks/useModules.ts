import { useState, useCallback, useMemo } from "react";
import { TrainingModule, ModuleCategory, ModuleFormData, ModuleStats, TranscodingStatus } from "@/types/module";

// Mock categories
const MOCK_CATEGORIES: ModuleCategory[] = [
  { id: "1", name: "Heavy Equipment Safety", icon: "Truck", description: "Safety protocols for heavy machinery", moduleCount: 5, isActive: true, sortOrder: 1 },
  { id: "2", name: "Personal Protective Equipment", icon: "HardHat", description: "PPE requirements and usage", moduleCount: 8, isActive: true, sortOrder: 2 },
  { id: "3", name: "Hazardous Materials", icon: "AlertTriangle", description: "Handling dangerous substances", moduleCount: 4, isActive: true, sortOrder: 3 },
  { id: "4", name: "Fall Protection", icon: "ArrowDown", description: "Working at heights safely", moduleCount: 6, isActive: true, sortOrder: 4 },
  { id: "5", name: "Electrical Safety", icon: "Zap", description: "Electrical hazard awareness", moduleCount: 3, isActive: true, sortOrder: 5 },
  { id: "6", name: "First Aid & Emergency Response", icon: "Heart", description: "Emergency procedures", moduleCount: 7, isActive: true, sortOrder: 6 },
  { id: "7", name: "Confined Spaces", icon: "Box", description: "Safe confined space entry", moduleCount: 2, isActive: true, sortOrder: 7 },
  { id: "8", name: "Lockout/Tagout", icon: "Lock", description: "Energy control procedures", moduleCount: 4, isActive: true, sortOrder: 8 },
];

// Mock modules
const MOCK_MODULES: TrainingModule[] = [
  {
    id: "m1",
    title: "Forklift Operation Basics",
    description: "Essential training for safe forklift operation",
    categoryId: "1",
    contentType: "video",
    thumbnailUrl: "/placeholder.svg",
    isPublished: true,
    transcodingStatus: "completed",
    videoOutputs: [
      { quality: "1080p", url: "#", fileSize: 524288000 },
      { quality: "720p", url: "#", fileSize: 262144000 },
      { quality: "HLS", url: "#", fileSize: 0 },
    ],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "m2",
    title: "PPE Selection Guide",
    description: "How to choose the right personal protective equipment",
    categoryId: "2",
    contentType: "pdf",
    isPublished: true,
    transcodingStatus: "none",
    fileName: "ppe-guide.pdf",
    fileSize: 2097152,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "m3",
    title: "Chemical Spill Response",
    description: "Procedures for handling chemical spills",
    categoryId: "3",
    contentType: "video",
    thumbnailUrl: "/placeholder.svg",
    isPublished: false,
    transcodingStatus: "processing",
    transcodingProgress: 65,
    createdAt: new Date("2024-01-22"),
    updatedAt: new Date("2024-01-22"),
  },
  {
    id: "m4",
    title: "Harness Inspection Procedures",
    description: "How to properly inspect fall protection harnesses",
    categoryId: "4",
    contentType: "video",
    thumbnailUrl: "/placeholder.svg",
    isPublished: true,
    transcodingStatus: "completed",
    videoOutputs: [
      { quality: "4K", url: "#", fileSize: 1073741824 },
      { quality: "1080p", url: "#", fileSize: 524288000 },
      { quality: "720p", url: "#", fileSize: 262144000 },
    ],
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-25"),
  },
  {
    id: "m5",
    title: "Arc Flash Awareness",
    description: "Understanding electrical arc flash hazards",
    categoryId: "5",
    contentType: "video",
    thumbnailUrl: "/placeholder.svg",
    isPublished: false,
    transcodingStatus: "failed",
    transcodingJobs: [
      {
        id: "job1",
        status: "failed",
        progress: 0,
        startedAt: new Date("2024-01-26T10:00:00"),
        error: "Video codec not supported. Please upload an MP4 file with H.264 encoding.",
      },
    ],
    createdAt: new Date("2024-01-26"),
    updatedAt: new Date("2024-01-26"),
  },
  {
    id: "m6",
    title: "CPR Certification Training",
    description: "Complete CPR and first aid certification course",
    categoryId: "6",
    contentType: "video",
    thumbnailUrl: "/placeholder.svg",
    isPublished: true,
    transcodingStatus: "pending",
    createdAt: new Date("2024-01-27"),
    updatedAt: new Date("2024-01-27"),
  },
];

export function useModules() {
  const [modules, setModules] = useState<TrainingModule[]>(MOCK_MODULES);
  const [categories, setCategories] = useState<ModuleCategory[]>(MOCK_CATEGORIES);
  const [isLoading, setIsLoading] = useState(false);

  const stats: ModuleStats = useMemo(() => ({
    totalModules: modules.length,
    videosProcessing: modules.filter(m => m.transcodingStatus === "processing" || m.transcodingStatus === "pending").length,
    failedTranscodings: modules.filter(m => m.transcodingStatus === "failed").length,
    publishedModules: modules.filter(m => m.isPublished).length,
  }), [modules]);

  const getModule = useCallback((id: string) => {
    return modules.find(m => m.id === id);
  }, [modules]);

  const getCategory = useCallback((id: string) => {
    return categories.find(c => c.id === id);
  }, [categories]);

  const createModule = useCallback(async (data: ModuleFormData) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 500));
    
    const newModule: TrainingModule = {
      id: `m${Date.now()}`,
      title: data.title,
      description: data.description,
      categoryId: data.categoryId,
      contentType: data.contentType,
      isPublished: data.isPublished,
      transcodingStatus: data.contentType === "video" ? "pending" : "none",
      fileName: data.file?.name,
      fileSize: data.file?.size,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setModules(prev => [...prev, newModule]);
    setIsLoading(false);
    return newModule;
  }, []);

  const updateModule = useCallback(async (id: string, data: Partial<ModuleFormData> & { fileName?: string; fileSize?: number; thumbnailUrl?: string }) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 500));
    
    setModules(prev => prev.map(m => 
      m.id === id 
        ? { ...m, ...data, updatedAt: new Date() } 
        : m
    ));
    setIsLoading(false);
  }, []);

  const deleteModule = useCallback(async (id: string) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setModules(prev => prev.filter(m => m.id !== id));
    setIsLoading(false);
  }, []);

  const deleteModules = useCallback(async (ids: string[]) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setModules(prev => prev.filter(m => !ids.includes(m.id)));
    setIsLoading(false);
  }, []);

  const publishModules = useCallback(async (ids: string[], publish: boolean) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setModules(prev => prev.map(m => 
      ids.includes(m.id) ? { ...m, isPublished: publish, updatedAt: new Date() } : m
    ));
    setIsLoading(false);
  }, []);

  const retryTranscoding = useCallback(async (id: string) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setModules(prev => prev.map(m => 
      m.id === id 
        ? { ...m, transcodingStatus: "pending" as TranscodingStatus, transcodingProgress: 0, updatedAt: new Date() } 
        : m
    ));
    setIsLoading(false);
  }, []);

  const updateCategory = useCallback(async (id: string, data: Partial<ModuleCategory>) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setCategories(prev => prev.map(c => 
      c.id === id ? { ...c, ...data } : c
    ));
    setIsLoading(false);
  }, []);

  const reorderCategories = useCallback(async (newOrder: ModuleCategory[]) => {
    setCategories(newOrder.map((c, i) => ({ ...c, sortOrder: i + 1 })));
  }, []);

  return {
    modules,
    categories,
    stats,
    isLoading,
    getModule,
    getCategory,
    createModule,
    updateModule,
    deleteModule,
    deleteModules,
    publishModules,
    retryTranscoding,
    updateCategory,
    reorderCategories,
  };
}
