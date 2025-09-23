import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  File as FileIcon,
  Folder,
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
        <FileIcon size={16} />
        {node.name} ({humanFileSize(node?.length)})
      </Label>
    </div>
  );
}
