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

export type SelectableFileField = {
  value?: number[];
  onChange: (value: number[]) => void;
};

export function FileTree({
  node,
  field,
}: {
  node: FileNode;
  field?: SelectableFileField;
}) {
  const [expanded, setExpanded] = useState(false);

  if (node.children) {
    // folder
    return (
      <div className="ml-2 space-y-1">
        <div
          className="flex cursor-pointer select-none items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-text-secondary transition-smooth hover:bg-surface-3 hover:text-foreground"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <Folder size={16} />
          <span className="truncate">{node.name}</span>
        </div>
        {expanded && (
          <div className="ml-4 border-l border-border-subtle pl-2">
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
    <div className="ml-6 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-text-secondary transition-smooth hover:bg-surface-3 hover:text-foreground">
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
        className="flex min-w-0 cursor-pointer items-center gap-2"
      >
        <CustomFileIcon node={node} />
        <span className="truncate">{node.name}</span>
        <span className="shrink-0 font-mono text-xs text-text-tertiary">
          {humanFileSize(node?.length)}
        </span>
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
