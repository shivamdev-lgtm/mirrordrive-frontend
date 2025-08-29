import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Download, Globe, Film, Music, FolderTree, Archive, Package } from "lucide-react";

export const MirrorForm = () => {
  const [url, setUrl] = useState("");
  const [mirrorType, setMirrorType] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [archiveMode, setArchiveMode] = useState("none");

  // Mock torrent files for demonstration
  const mockTorrentFiles = [
    "Movie.mkv (4.2 GB)",
    "Subtitles/English.srt (45 KB)",
    "Subtitles/Spanish.srt (42 KB)", 
    "Sample/sample.mkv (15 MB)",
    "Info.txt (1 KB)"
  ];

  const handleFileSelect = (filename: string, checked: boolean) => {
    if (checked) {
      setSelectedFiles([...selectedFiles, filename]);
    } else {
      setSelectedFiles(selectedFiles.filter(f => f !== filename));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Mirror request:", { 
      url, 
      mirrorType, 
      selectedFiles: mirrorType === "torrent" ? selectedFiles : undefined,
      archiveMode 
    });
  };

  return (
    <Card className="glass glass-hover transition-smooth p-6">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg gradient-primary">
            <Download className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Create New Mirror</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url" className="text-sm font-medium">
              URL or Magnet Link
            </Label>
            <Input
              id="url"
              type="text"
              placeholder="https://example.com/file.zip or magnet:?xt=..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="glass transition-smooth focus:ring-primary focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Mirror Type</Label>
            <Select value={mirrorType} onValueChange={setMirrorType}>
              <SelectTrigger className="glass transition-smooth">
                <SelectValue placeholder="Select mirror type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="direct">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Direct Download
                  </div>
                </SelectItem>
                <SelectItem value="torrent">
                  <div className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Torrent
                  </div>
                </SelectItem>
                <SelectItem value="youtube">
                  <div className="flex items-center gap-2">
                    <Film className="h-4 w-4" />
                    YouTube/Video
                  </div>
                </SelectItem>
                <SelectItem value="audio">
                  <div className="flex items-center gap-2">
                    <Music className="h-4 w-4" />
                    Audio Only
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* File Selection for Torrents */}
          {mirrorType === "torrent" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <FolderTree className="h-4 w-4 text-primary" />
                <Label className="text-sm font-medium">Select Files to Download</Label>
              </div>
              <Card className="glass-subtle p-4 max-h-48 overflow-y-auto">
                <div className="space-y-3">
                  {mockTorrentFiles.map((file, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Checkbox
                        id={`file-${index}`}
                        checked={selectedFiles.includes(file)}
                        onCheckedChange={(checked) => handleFileSelect(file, checked as boolean)}
                      />
                      <Label
                        htmlFor={`file-${index}`}
                        className="text-sm text-muted-foreground cursor-pointer flex-1"
                      >
                        {file}
                      </Label>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* Archive Options */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Archive className="h-4 w-4 text-primary" />
              <Label className="text-sm font-medium">Archive Options</Label>
            </div>
            <RadioGroup 
              value={archiveMode} 
              onValueChange={setArchiveMode}
              className="grid grid-cols-1 gap-3"
            >
              <div className="flex items-center space-x-3 p-3 glass-subtle rounded-lg">
                <RadioGroupItem value="none" id="none" />
                <Label htmlFor="none" className="text-sm cursor-pointer flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Keep original format
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 glass-subtle rounded-lg">
                <RadioGroupItem value="extract" id="extract" />
                <Label htmlFor="extract" className="text-sm cursor-pointer flex items-center gap-2">
                  <FolderTree className="h-4 w-4" />
                  Extract archives (.zip, .rar, etc.)
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 glass-subtle rounded-lg">
                <RadioGroupItem value="compress" id="compress" />
                <Label htmlFor="compress" className="text-sm cursor-pointer flex items-center gap-2">
                  <Archive className="h-4 w-4" />
                  Compress to .zip
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button 
            type="submit" 
            variant="premium"
            className="w-full font-medium"
            disabled={!url || !mirrorType || (mirrorType === "torrent" && selectedFiles.length === 0)}
          >
            Start Mirroring
          </Button>
        </form>
      </div>
    </Card>
  );
};