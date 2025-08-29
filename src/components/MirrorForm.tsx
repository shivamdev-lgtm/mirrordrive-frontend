import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Globe, Film, Music } from "lucide-react";

export const MirrorForm = () => {
  const [url, setUrl] = useState("");
  const [mirrorType, setMirrorType] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Mirror request:", { url, mirrorType });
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

          <Button 
            type="submit" 
            variant="premium"
            className="w-full font-medium"
            disabled={!url || !mirrorType}
          >
            Start Mirroring
          </Button>
        </form>
      </div>
    </Card>
  );
};