import { useState } from "react";
import { ChevronRight, ChevronDown, Folder, File, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface FileNode {
  id: string;
  name: string;
  path: string;
  type: "file" | "folder";
  children?: FileNode[];
}

interface FileTreeItemProps {
  node: FileNode;
  level: number;
  selected: Set<string>;
  onSelect: (id: string, checked: boolean) => void;
}

function FileTreeItem({ node, level, selected, onSelect }: FileTreeItemProps) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selected.has(node.id);

  const handleToggle = () => {
    if (hasChildren) {
      setExpanded(!expanded);
    }
  };

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-2 py-1.5 px-2 hover-elevate rounded-md",
          isSelected && "bg-accent"
        )}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
      >
        {hasChildren ? (
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 p-0"
            onClick={handleToggle}
            data-testid={`button-expand-${node.name}`}
          >
            {expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        ) : (
          <div className="w-5" />
        )}

        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelect(node.id, !!checked)}
          data-testid={`checkbox-${node.name}`}
        />

        {node.type === "folder" ? (
          expanded ? (
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Folder className="h-4 w-4 text-muted-foreground" />
          )
        ) : (
          <File className="h-4 w-4 text-muted-foreground" />
        )}

        <span className="text-sm truncate flex-1" onClick={handleToggle}>
          {node.name}
        </span>
      </div>

      {expanded && hasChildren && (
        <div>
          {node.children!.map((child) => (
            <FileTreeItem
              key={child.id}
              node={child}
              level={level + 1}
              selected={selected}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface FileTreePickerProps {
  files: FileNode[];
  onSelectionChange?: (selected: string[]) => void;
}

export function FileTreePicker({ files, onSelectionChange }: FileTreePickerProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");

  const handleSelect = (id: string, checked: boolean) => {
    const newSelected = new Set(selected);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelected(newSelected);
    onSelectionChange?.(Array.from(newSelected));
  };

  const filterNodes = (nodes: FileNode[]): FileNode[] => {
    if (!searchTerm) return nodes;
    
    return nodes.filter(node => {
      if (node.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return true;
      }
      if (node.children) {
        return filterNodes(node.children).length > 0;
      }
      return false;
    });
  };

  const filteredFiles = filterNodes(files);

  return (
    <div className="space-y-4">
      <Input
        placeholder="Search files and folders..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        data-testid="input-search-files"
      />

      <ScrollArea className="h-[400px] border rounded-md p-2">
        {filteredFiles.map((node) => (
          <FileTreeItem
            key={node.id}
            node={node}
            level={0}
            selected={selected}
            onSelect={handleSelect}
          />
        ))}
      </ScrollArea>

      {selected.size > 0 && (
        <div className="text-sm text-muted-foreground">
          {selected.size} item{selected.size !== 1 ? "s" : ""} selected
        </div>
      )}
    </div>
  );
}
