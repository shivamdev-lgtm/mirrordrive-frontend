import { useCallback } from "react";
import { MirrorItem } from "@/models/MirrorItem";
import { FileNode } from "@/models/FileNode";

/**
 * Hook to convert MirrorItem list to FileNode tree
 */
export const useMirrorItemsToFileNodes = (items: MirrorItem[]) => {
  const convert = useCallback(
    (
      items: MirrorItem[],
      parentPath: string = ""
    ): Record<string, FileNode> => {
      const result: Record<string, FileNode> = {};

      items.forEach((item, index) => {
        const fullPath = parentPath ? `${parentPath}/${item.name}` : item.name;

        if (item.files && item.files.length > 0) {
          // It's a folder
          result[item.name] = {
            name: item.name,
            mimeType: item.mime_type,
            children: convert(item.files, fullPath),
            fullPath,
          };
        } else {
          // It's a file
          result[item.name] = {
            name: item.name,
            index,
            mimeType: item.mime_type,
            length: item.size,
            fullPath,
          };
        }
      });

      return result;
    },
    []
  );

  // Return memoized conversion
  return convert(items);
};
