import React, { useState } from 'react';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FileNode {
  name: string;
  size?: string;
  selected: boolean;
  type: 'file' | 'folder';
  children?: FileNode[];
}

interface FileTreeNodeProps {
  node: FileNode;
  depth: number;
  onToggleSelect?: (path: string[]) => void;
  path: string[];
}

const FileTreeNode: React.FC<FileTreeNodeProps> = ({ node, depth, onToggleSelect, path }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const currentPath = [...path, node.name];
  
  const handleToggleExpand = () => {
    if (node.type === 'folder') {
      setIsExpanded(!isExpanded);
    }
  };

  const handleToggleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSelect?.(currentPath);
  };

  const getIcon = () => {
    if (node.type === 'folder') {
      return isExpanded ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />;
    }
    return <File className="h-4 w-4" />;
  };

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="select-none">
      <div 
        className={cn(
          "flex items-center gap-2 p-2 rounded-md hover:bg-secondary/50 cursor-pointer transition-colors",
          "group"
        )}
        style={{ paddingLeft: `${depth * 1.5 + 0.5}rem` }}
        onClick={handleToggleExpand}
      >
        {/* Expand/Collapse Arrow */}
        <div className="w-4 h-4 flex items-center justify-center">
          {node.type === 'folder' && hasChildren && (
            isExpanded ? 
              <ChevronDown className="h-3 w-3 text-muted-foreground" /> : 
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
          )}
        </div>

        {/* Selection Checkbox */}
        <div 
          className={cn(
            "w-4 h-4 rounded border-2 flex items-center justify-center transition-colors",
            node.selected 
              ? "bg-primary border-primary" 
              : "border-muted-foreground hover:border-primary/50"
          )}
          onClick={handleToggleSelect}
        >
          {node.selected && (
            <div className="w-2 h-2 bg-primary-foreground rounded-sm" />
          )}
        </div>

        {/* Icon */}
        <div className={cn(
          "text-muted-foreground transition-colors",
          node.type === 'folder' && "text-primary/70"
        )}>
          {getIcon()}
        </div>

        {/* Name and Size */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className={cn(
              "text-sm font-medium truncate",
              node.type === 'folder' && "text-foreground"
            )}>
              {node.name}
            </span>
            {node.size && (
              <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                {node.size}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Children */}
      {node.type === 'folder' && hasChildren && isExpanded && (
        <div className="transition-all duration-200 ease-in-out">
          {node.children!.map((child, index) => (
            <FileTreeNode
              key={`${child.name}-${index}`}
              node={child}
              depth={depth + 1}
              onToggleSelect={onToggleSelect}
              path={currentPath}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface FileTreeProps {
  files: FileNode[];
  onToggleSelect?: (path: string[]) => void;
  className?: string;
}

export const FileTree: React.FC<FileTreeProps> = ({ files, onToggleSelect, className }) => {
  return (
    <div className={cn("space-y-1", className)}>
      {files.map((file, index) => (
        <FileTreeNode
          key={`${file.name}-${index}`}
          node={file}
          depth={0}
          onToggleSelect={onToggleSelect}
          path={[]}
        />
      ))}
    </div>
  );
};