import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Download,
  Globe,
  Film,
  Music,
  FolderTree,
  Archive,
  Package,
  Info,
} from "lucide-react";
import { useEnqueueMirrorMutation } from "@/api/useCreateMirror";
import { useToast } from "@/hooks/use-toast";
import { AxiosError } from "axios";
import { Form, FormField, FormItem, FormMessage } from "./ui/form";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MirrorRequestSchema } from "@/validations/MirrorRequests";
import * as z from "zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { TorrentFileSelectorDialogue } from "./TorrentFileSelectorDialogue";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

type FormValues = z.infer<typeof MirrorRequestSchema>;

export const MirrorForm = () => {
  const { mutateAsync } = useEnqueueMirrorMutation();
  const { toast } = useToast();
  const navigate = useNavigate();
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

  const onFormSubmit = async (values: FormValues) => {
    try {
      const data = await mutateAsync({
        url: values.URL,
        post_download_task: values.postDownloadTask,
        selected_files: values.selectedFiles,
        file: values.file,
      });

      toast({
        title: "Mirror Created",
        description: data.status,
        variant: "default",
      });

      navigate(`/mirrors/${data.task_id}`);
    } catch (error) {
      if (error instanceof AxiosError && error.status === 409) {
        toast({
          title: "Error creating mirror",
          description: error.response?.data?.error || error.message,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Error creating mirror",
        description: "Failed to create mirror. Please try again.",
        variant: "destructive",
      });
    }
  };

  const toggleDialogue = () => {
    setIsDialogueOpen(!isDialogueOpen);
  };

  return (
    <Card className="glass glass-hover transition-smooth p-6 h-fit">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg gradient-primary">
            <Download className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">
            Create New Mirror
          </h2>
        </div>
        <FormProvider {...form}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onFormSubmit)}
              className="space-y-4"
            >
              {/* URL */}
              <div className="flex flex-col">
                <div className="flex gap-2 items-end">
                  <FormField
                    control={form.control}
                    name="URL"
                    render={({ field }) => (
                      <FormItem className="space-y-2 w-full">
                        <Label htmlFor="url" className="text-sm font-medium">
                          URL or Magnet Link
                        </Label>
                        <Input
                          id="url"
                          type="text"
                          disabled={
                            form.formState.isSubmitting || form.watch("file")
                          }
                          placeholder="https://example.com/file.zip or magnet:?xt=..."
                          {...field}
                          value={
                            form.watch("file")
                              ? form.watch("file").name
                              : field.value
                          }
                          className="glass transition-smooth focus:ring-primary focus:border-primary"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="file"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <Button
                          type="button"
                          variant="premium"
                          className="shrink-0"
                          onClick={() =>
                            document.getElementById("torrentUpload")?.click()
                          }
                        >
                          Upload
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
                </div>

                {form.watch("file") && (
                  <Button
                    type="button"
                    variant="link"
                    className="w-fit px-0"
                    onClick={() => {
                      const input = document.getElementById(
                        "torrentUpload"
                      ) as HTMLInputElement;
                      if (input) input.value = "";
                      form.setValue("file", undefined);
                      form.setValue("selectedFiles", []);
                    }}
                  >
                    Remove
                  </Button>
                )}
              </div>
              {/* Mirror Type */}
              <FormField
                control={form.control}
                name="mirrorType"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <Label className="text-sm font-medium">Mirror Type</Label>
                    <Select value={field.value} onValueChange={field.onChange}>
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
                  </FormItem>
                )}
              />

              {/* File Selection (for torrents) */}
              {form.watch("mirrorType") === "torrent" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <FolderTree className="h-4 w-4 text-primary" />
                    <Label className="text-sm font-medium">
                      Select Files to Download
                    </Label>
                  </div>
                  <TorrentFileSelectorDialogue
                    torrent={form.watch("file") ?? form.watch("URL") ?? ""}
                    isDialogueOpen={isDialogueOpen}
                    toggleDialogue={toggleDialogue}
                    formControl={form.control}
                  />
                  {(form.watch("selectedFiles")?.length ?? 0) > 0 && (
                    <div className="text-sm text-muted-foreground">
                      {form.watch("selectedFiles")?.length ?? 0} file
                      {form.watch("selectedFiles")?.length ?? 0 > 1
                        ? "s"
                        : ""}{" "}
                      selected
                    </div>
                  )}
                </div>
              )}

              {/* Archive Options */}
              <FormField
                control={form.control}
                name="postDownloadTask"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Archive className="h-4 w-4 text-primary" />
                      <Label className="text-sm font-medium">
                        Archive Options
                      </Label>
                    </div>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="grid grid-cols-1 gap-3"
                    >
                      <div className="flex items-center space-x-3 p-3 glass-subtle rounded-lg">
                        <RadioGroupItem value="none" id="none" />
                        <Label
                          htmlFor="none"
                          className="text-sm cursor-pointer flex items-center gap-2"
                        >
                          <Package className="h-4 w-4" />
                          Keep original format
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-3 glass-subtle rounded-lg">
                        <RadioGroupItem value="extract" id="extract" />
                        <Label
                          htmlFor="extract"
                          className="text-sm cursor-pointer flex items-center gap-2"
                        >
                          <FolderTree className="h-4 w-4" />
                          Extract archives (.zip, .rar, etc.)
                        </Label>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="ml-2 text-muted-foreground hover:text-foreground"
                              >
                                <Info className="h-4 w-4" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                Ignored if not of types: .zip, .rar, .7z,
                                .tar.gz
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <div className="flex items-center space-x-3 p-3 glass-subtle rounded-lg">
                        <RadioGroupItem value="archive" id="archive" />
                        <Label
                          htmlFor="archive"
                          className="text-sm cursor-pointer flex items-center gap-2"
                        >
                          <Archive className="h-4 w-4" />
                          Compress to .zip
                        </Label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="ml-2 text-muted-foreground hover:text-foreground"
                              >
                                <Info className="h-4 w-4" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                Useful for downloading torrents with many files
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </RadioGroup>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                variant="premium"
                className="w-full font-medium"
                disabled={form.formState.isSubmitting}
              >
                Start Mirroring
              </Button>
            </form>
          </Form>
        </FormProvider>
      </div>
    </Card>
  );
};
