import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FileText,
  Film,
  Music,
  Archive,
  Image,
  File,
} from "lucide-react";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { FileNode } from "@/models/FileNode";
import { humanFileSize } from "@/lib/utils";
import { ControllerRenderProps, FieldValues } from "react-hook-form";

export function FileTree({
  node,
  field,
}: {
  node: FileNode;
  field?: ControllerRenderProps<FieldValues, "selectedFiles">;
}) {
  const [expanded, setExpanded] = useState(false);

  if (node.children) {
    // folder
    return (
      <div className="ml-4">
        <div
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <Folder size={16} />
          <span className="text-sm">{node.name}</span>
        </div>
        {expanded && (
          <div className="ml-4">
            {Object.values(node.children).map((child) => (
              <FileTree
                key={child.name + child.fullPath}
                node={child}
                field={field}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // file
  return (
    <div className="flex items-center gap-2 ml-8">
      {!!field && (
        <Checkbox
          id={node.fullPath}
          checked={field.value?.includes(node.index)}
          onCheckedChange={(checked) => {
            if (node.index === undefined) return;

            const newValue = checked
              ? [...(field.value ?? []), node.index]
              : field.value.filter((f) => f !== node.index);

            field.onChange(newValue);
          }}
        />
      )}
      <Label
        htmlFor={node.fullPath}
        className="flex items-center gap-2 text-sm cursor-pointer"
      >
        <CustomFileIcon node={node} />
        {node.name} ({humanFileSize(node?.length)})
      </Label>
    </div>
  );
}

const CustomFileIcon = ({ node }: { node: FileNode }) => {
  if (!node.name) return <File className="w-4 h-4" />;

  // Prefer mimeType if available
  if (node.mimeType) {
    if (node.mimeType.startsWith("video")) return <Film className="w-4 h-4" />;
    if (node.mimeType.startsWith("audio")) return <Music className="w-4 h-4" />;
    if (node.mimeType.startsWith("image")) return <Image className="w-4 h-4" />;
    if (
      node.mimeType === "application/zip" ||
      node.mimeType === "application/x-rar-compressed"
    )
      return <Archive className="w-4 h-4" />;
    if (node.mimeType.startsWith("text"))
      return <FileText className="w-4 h-4" />;
  }

  // Fallback: check file extension
  const ext = node.name.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "mp4":
    case "mkv":
    case "mov":
      return <Film className="w-4 h-4" />;
    case "mp3":
    case "wav":
      return <Music className="w-4 h-4" />;
    case "jpg":
    case "jpeg":
    case "png":
    case "gif":
      return <Image className="w-4 h-4" />;
    case "zip":
    case "rar":
    case "7z":
      return <Archive className="w-4 h-4" />;
    case "txt":
    case "md":
    case "csv":
    case "json":
      return <FileText className="w-4 h-4" />;
    default:
      return <File className="w-4 h-4" />;
  }
};
