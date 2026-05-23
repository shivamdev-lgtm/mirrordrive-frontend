import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AxiosError } from "axios";
import {
  Archive,
  Download,
  FileUp,
  FolderTree,
  Info,
  Link as LinkIcon,
  Package,
  Video,
} from "lucide-react";
import { useEnqueueMirrorMutation } from "@/api/useCreateMirror";
import { useToast } from "@/hooks/use-toast";
import { MirrorRequestSchema } from "@/validations/MirrorRequests";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Form, FormField, FormItem, FormMessage } from "./ui/form";
import { TorrentFileSelectorDialogue } from "./TorrentFileSelectorDialogue";

type FormValues = z.infer<typeof MirrorRequestSchema>;

export const MirrorForm = () => {
  const { mutateAsync } = useEnqueueMirrorMutation();
  const { toast } = useToast();
  const navigate = useNavigate();
  const urlInputRef = useRef<HTMLInputElement | null>(null);
  const [isDialogueOpen, setIsDialogueOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(MirrorRequestSchema),
    defaultValues: {
      URL: "",
      mirrorType: "normal",
      selectedFiles: [],
      postDownloadTask: "none",
      file: undefined,
    },
  });

  const selectedFile = form.watch("file");
  const mirrorType = form.watch("mirrorType");

  useEffect(() => {
    const focusCreateMirrorField = () => {
      if (window.location.hash !== "#create-mirror") return;

      window.setTimeout(() => {
        document
          .getElementById("create-mirror")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });

        const input = urlInputRef.current;
        if (!input || input.disabled) return;
        input.focus({ preventScroll: true });
      }, 140);
    };

    focusCreateMirrorField();
    window.addEventListener("hashchange", focusCreateMirrorField);
    window.addEventListener(
      "mirrordrive:focus-create-mirror",
      focusCreateMirrorField,
    );

    return () => {
      window.removeEventListener("hashchange", focusCreateMirrorField);
      window.removeEventListener(
        "mirrordrive:focus-create-mirror",
        focusCreateMirrorField,
      );
    };
  }, []);

  const onFormSubmit = async (values: FormValues) => {
    try {
      const data = await mutateAsync({
        url: values.URL,
        post_download_task: values.postDownloadTask,
        selected_files: values.selectedFiles,
        file: values.file,
      });

      toast({
        title: "Download started",
        description: "We'll save it to your Google Drive when it finishes.",
      });

      navigate(`/mirrors/${data.task_id}`);
    } catch (error) {
      const description =
        error instanceof AxiosError
          ? error.response?.data?.error || error.message
          : "Couldn't start the download. Please try again.";

      toast({
        title: "Download failed to start",
        description,
        variant: "destructive",
      });
    }
  };

  const resetFile = () => {
    const input = document.getElementById("torrentUpload") as HTMLInputElement;
    if (input) input.value = "";
    form.setValue("file", undefined);
    form.setValue("selectedFiles", []);
  };

  return (
    <Card id="create-mirror" className="scroll-mt-24 p-5">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Download className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            New download
          </h2>
          <p className="text-sm text-text-secondary">
            Paste a link or upload a .torrent file to start downloading.
          </p>
        </div>
      </div>

      <FormProvider {...form}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="URL"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <Label htmlFor="url">Download link</Label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                    <Input
                      id="url"
                      type="text"
                      disabled={form.formState.isSubmitting || !!selectedFile}
                      placeholder="Paste any download link here"
                      {...field}
                      value={selectedFile ? selectedFile.name : field.value}
                      ref={(node) => {
                        field.ref(node);
                        urlInputRef.current = node;
                      }}
                      className="pl-9"
                    />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <Label>Or upload a .torrent file</Label>
                    {selectedFile && (
                      <Button type="button" variant="ghost" size="sm" onClick={resetFile}>
                        Remove
                      </Button>
                    )}
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full justify-start"
                    onClick={() => document.getElementById("torrentUpload")?.click()}
                    disabled={form.formState.isSubmitting}
                  >
                    <FileUp className="h-4 w-4" />
                    {selectedFile ? selectedFile.name : "Choose .torrent file"}
                  </Button>
                  <input
                    id="torrentUpload"
                    type="file"
                    accept=".torrent"
                    className="hidden"
                    onChange={(e) => {
                      field.onChange(e.target.files?.[0]);
                      form.setValue("URL", "");
                      form.setValue("mirrorType", "torrent");
                      form.setValue("selectedFiles", []);
                    }}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mirrorType"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <Label>Download type</Label>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">
                        <span className="flex items-center gap-2">
                          <LinkIcon className="h-4 w-4" />
                          Link (direct download)
                        </span>
                      </SelectItem>
                      <SelectItem value="torrent">
                        <span className="flex items-center gap-2">
                          <Download className="h-4 w-4" />
                          Torrent (P2P)
                        </span>
                      </SelectItem>
                      <SelectItem value="ytdl">
                        <span className="flex items-center gap-2">
                          <Video className="h-4 w-4" />
                          Video or media link
                        </span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />

            {mirrorType === "torrent" && (
              <div className="space-y-3 rounded-xl border border-border-subtle bg-surface-1 p-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FolderTree className="h-4 w-4 text-primary" />
                  Choose files
                </div>
                <TorrentFileSelectorDialogue
                  torrent={selectedFile ?? form.watch("URL") ?? ""}
                  isDialogueOpen={isDialogueOpen}
                  toggleDialogue={() => setIsDialogueOpen((open) => !open)}
                  formControl={form.control}
                />
                {(form.watch("selectedFiles")?.length ?? 0) > 0 && (
                  <p className="text-sm text-text-secondary">
                    {form.watch("selectedFiles")?.length ?? 0} file
                    {(form.watch("selectedFiles")?.length ?? 0) > 1 ? "s" : ""} selected
                  </p>
                )}
              </div>
            )}

            <FormField
              control={form.control}
              name="postDownloadTask"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Archive className="h-4 w-4 text-primary" />
                    <Label>After download</Label>
                  </div>
                  <RadioGroup value={field.value} onValueChange={field.onChange} className="grid gap-2">
                    {[
                      {
                        value: "none",
                        icon: Package,
                        label: "Keep original",
                        help: "Upload the downloaded file or folder as-is.",
                      },
                      {
                        value: "extract",
                        icon: FolderTree,
                        label: "Extract archives",
                        help: "Ignored if the file is not an archive.",
                      },
                      {
                        value: "archive",
                        icon: Archive,
                        label: "Compress to ZIP",
                        help: "Useful for torrents with many files.",
                      },
                    ].map((option) => (
                      <label
                        key={option.value}
                        htmlFor={option.value}
                        className="flex cursor-pointer items-center gap-3 rounded-lg border border-border-subtle bg-surface-1 p-3 transition-smooth hover:bg-surface-2"
                      >
                        <RadioGroupItem value={option.value} id={option.value} />
                        <option.icon className="h-4 w-4 text-text-secondary" />
                        <span className="flex-1 text-sm font-medium">{option.label}</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger type="button" className="text-text-tertiary">
                              <Info className="h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{option.help}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </label>
                    ))}
                  </RadioGroup>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              Start download
            </Button>
          </form>
        </Form>
      </FormProvider>
    </Card>
  );
};
