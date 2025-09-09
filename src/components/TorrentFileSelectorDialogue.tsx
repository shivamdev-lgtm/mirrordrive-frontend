import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { File } from "lucide-react";
import { FormField, FormItem, FormMessage } from "./ui/form";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useGetTorrentFilesQuery } from "@/api/useGetTorrentFilesQuery";
import { buildFileTree } from "@/lib/utils";
import { useGetMagnetInfoQuery } from "@/api/useGetTorrentInfo";
import { FileTree } from "./FileTree";

type TorrentInputProps = {
  torrent: string | File;
  isDialogueOpen: boolean;
  toggleDialogue: () => void;
  formControl: any;
};

export const TorrentFileSelectorDialogue = ({
  torrent,
  isDialogueOpen,
  toggleDialogue,
  formControl,
}: TorrentInputProps) => {
  const { toast } = useToast();

  const {
    data: torrentFileInfo,
    isLoading: isLoadingTorrentFileInfo,
    isError: isErrorTorrentFileInfo,
    error: torrentFileInfoError,
  } = useGetTorrentFilesQuery(
    typeof torrent === "string" ? undefined : torrent,
    typeof torrent !== "string"
  );

  const {
    data: magnetInfo,
    isLoading: isLoadingMagnetInfo,
    isError: isErrorMagnetInfo,
    error: torrentMagnetInfoError,
  } = useGetMagnetInfoQuery(typeof torrent === "string" ? torrent : undefined);

  const isLoadingTorrentInfo =
    typeof torrent === "string"
      ? isLoadingMagnetInfo
      : isLoadingTorrentFileInfo;
  const isErrorTorrentInfo =
    typeof torrent === "string" ? isErrorMagnetInfo : isErrorTorrentFileInfo;
  const errText =
    typeof torrent === "string" ? torrentMagnetInfoError : torrentFileInfoError;

  const torrentInfo =
    typeof torrent === "string" ? magnetInfo : torrentFileInfo;

  useEffect(() => {
    if (isErrorTorrentInfo) {
      toast({
        title: "Error",
        description: errText?.toString() || "Failed to load torrent info",
        variant: "destructive",
      });
    }
  }, [isErrorTorrentInfo, errText, toast]);

  return (
    <Dialog open={isDialogueOpen} onOpenChange={toggleDialogue}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="glass-subtle w-full flex items-center gap-2"
          disabled={
            isLoadingTorrentInfo ||
            isErrorTorrentInfo ||
            !torrentInfo?.files?.length
          }
        >
          <File className="h-4 w-4" />
          {isLoadingTorrentInfo && "Loading Files..."}
          {!isLoadingTorrentInfo &&
            !isErrorTorrentInfo &&
            torrentInfo?.files?.length &&
            `Select Torrent Files (${torrentInfo?.files?.length} available)`}
          {!isLoadingTorrentInfo &&
            !isErrorTorrentInfo &&
            !torrentInfo?.files?.length &&
            "File selection not available on this torrent"}
        </Button>
      </DialogTrigger>
      <DialogContent className="glass max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Select Torrent Files</DialogTitle>
        </DialogHeader>
        <FormField
          control={formControl}
          name="selectedFiles"
          render={({ field }) => {
            const tree = buildFileTree(torrentInfo?.files ?? []);

            return (
              <FormItem className="space-y-3">
                {torrentInfo?.files?.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No files available.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                    {Object.values(tree.children ?? {}).map((node) => (
                      <FileTree key={node.name} node={node} field={field} />
                    ))}
                  </div>
                )}
                <FormMessage />
              </FormItem>
            );
          }}
        />
        <Button
          type="button"
          onClick={() => toggleDialogue()}
          className="w-full mt-4"
        >
          Save Selection
        </Button>
      </DialogContent>
    </Dialog>
  );
};
