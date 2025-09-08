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
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Download,
  Globe,
  Film,
  Music,
  FolderTree,
  Archive,
  Package,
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

type FormValues = z.infer<typeof MirrorRequestSchema>;

export const MirrorForm = () => {
  const { mutateAsync } = useEnqueueMirrorMutation();
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(MirrorRequestSchema),
    defaultValues: {
      URL: "",
      mirrorType: "normal",
      selectedFiles: [],
      postDownloadTask: "none",
    },
  });

  const onFormSubmit = async (values: FormValues) => {
    try {
      const data = await mutateAsync({
        url: values.URL,
        post_download_task: values.postDownloadTask,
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

  return (
    <Card className="glass glass-hover transition-smooth p-6">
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
              <FormField
                control={form.control}
                name="URL"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <Label htmlFor="url" className="text-sm font-medium">
                      URL or Magnet Link
                    </Label>
                    <Input
                      id="url"
                      type="text"
                      placeholder="https://example.com/file.zip or magnet:?xt=..."
                      {...field}
                      className="glass transition-smooth focus:ring-primary focus:border-primary"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                  <Card className="glass-subtle p-4 max-h-48 overflow-y-auto">
                    <div className="space-y-3">
                      {["file1.mkv", "file2.srt"].map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3"
                        >
                          <Checkbox
                            id={`file-${index}`}
                            checked={form
                              .watch("selectedFiles")
                              ?.includes(file)}
                            onCheckedChange={(checked) => {
                              const prev = form.getValues("selectedFiles");
                              if (checked) {
                                form.setValue("selectedFiles", [
                                  ...(prev ?? []),
                                  file,
                                ]);
                              } else {
                                form.setValue(
                                  "selectedFiles",
                                  prev?.filter((f) => f !== file)
                                );
                              }
                            }}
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
