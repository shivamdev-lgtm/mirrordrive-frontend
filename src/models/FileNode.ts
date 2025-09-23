export type FileNode = {
  name: string;
  /**
   * Only for files, undefined for folders
   */
  index?: number;
  /**
   * Only for files, undefined for folders
   */
  length?: number; // only for files
  children?: Record<string, FileNode>;
  fullPath?: string;
  mimeType?: string;
};
