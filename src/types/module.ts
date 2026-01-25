export type ContentType = "video" | "pdf";

export type TranscodingStatus = "none" | "pending" | "processing" | "completed" | "failed";

export type VideoQuality = "4K" | "1080p" | "720p" | "480p" | "HLS";

export interface VideoOutput {
  quality: VideoQuality;
  url: string;
  fileSize: number;
}

export interface TranscodingJob {
  id: string;
  status: TranscodingStatus;
  progress: number;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
  outputs?: VideoOutput[];
}

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  contentType: ContentType;
  thumbnailUrl?: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  isPublished: boolean;
  transcodingStatus: TranscodingStatus;
  transcodingProgress?: number;
  transcodingJobs?: TranscodingJob[];
  videoOutputs?: VideoOutput[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ModuleCategory {
  id: string;
  name: string;
  icon: string;
  description?: string;
  moduleCount: number;
  isActive: boolean;
  sortOrder: number;
}

export interface ModuleFormData {
  title: string;
  description: string;
  categoryId: string;
  contentType: ContentType;
  isPublished: boolean;
  file?: File;
  thumbnail?: File;
  thumbnailUrl?: string;
}

export interface ModuleStats {
  totalModules: number;
  videosProcessing: number;
  failedTranscodings: number;
  publishedModules: number;
}
