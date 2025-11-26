"use client";

import { useState, useCallback, useEffect } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { H1, Large, Lead } from "@/components/ui/Typography";
import { CloudUpload, Trash2, X } from "lucide-react";
import Dropzone, { FileWithPath } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Page = () => {
  const [files, setFiles] = useState<FileWithPath[]>([]);
  const [uploading, setUploading] = useState(false);
  const [update, setUpdate] = useState(1);
  const router = useRouter();

  const handleDrop = useCallback(
    (acceptedFiles: FileWithPath[], rejectedFiles: any[]) => {
      setFiles((prev) => [...prev, ...acceptedFiles]);
      // handle rejected files
      if (rejectedFiles.length > 0) {
        const invalidNames = rejectedFiles.map((f) => f.file.name).join(", ");
        toast("Unsupported file type", {
          description: "Please upload JPEG or PNG images only.",
          duration: 4000,
        });
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      files.forEach((file) => URL.revokeObjectURL((file as any).preview));
    };
  }, [files]);

  const removeFile = (file: FileWithPath) => {
    setFiles((prev) => prev.filter((f) => f !== file));
  };

  // TODO: Create loading page for when uploading
  const handleUpload = async () => {
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach((file) => formData.append("images", file)); // key: "images"

    try {
      setUploading(true);
      const response = await axios.post("/api/imageupload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("Upload success:", response.data);

      setUpdate((prev) => (prev += 1));

      setFiles([]); // Clear files after upload

      const createPostsResponse = await axios.get("/api/generateInitialPosts");
      console.log("Create Images Success: ", createPostsResponse.data);

      toast("Images saved", {
        description:
          "The image has been successfully saved. Go to Upcoming Posts to see your scheduled posts",
        duration: 4000,
      });

      router.push("/dashboard/home");
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-8 items-center justify-center">
      <Card className="flex flex-col w-[985px] h-full p-16">
        <CardHeader>
          <CardTitle>
            <H1>Build your library</H1>
          </CardTitle>
          <CardDescription>
            <Lead>
              Add at least 3 images so we can start creating, scheduling, and
              publishing your posts.
            </Lead>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Dropzone
            onDrop={handleDrop}
            accept={{
              "image/jpeg": [],
              "image/png": [],
            }}
          >
            {({ getRootProps, getInputProps, isDragActive }) => (
              <div
                {...getRootProps()}
                className={`
                flex flex-col items-center justify-center
                border-2 border-dashed rounded-xl p-6
                transition-colors duration-300
                cursor-pointer
                ${
                  isDragActive
                    ? "border-blue-400 bg-blue-50"
                    : "border-gray-300 bg-white"
                }
                hover:border-blue-400
              `}
              >
                <input {...getInputProps()} />
                <CloudUpload className="w-12 h-12 text-gray-400 mb-4" />
                <p className="text-center text-gray-600">
                  Drag 'n' drop some files here, or click to select files
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Supported formats: JPG, PNG
                </p>

                {files.length > 0 && (
                  <div className="flex flex-wrap gap-4 mt-4">
                    {files.map((file, index) => {
                      const preview = file.type.startsWith("image/")
                        ? URL.createObjectURL(file)
                        : null;

                      return (
                        <div
                          key={index}
                          className="relative w-24 h-24 border rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center"
                        >
                          {preview ? (
                            <img
                              src={preview}
                              alt={file.name}
                              className="object-cover w-full h-full cursor-default"
                              onClick={(e) => e.stopPropagation()}
                            />
                          ) : (
                            <p className="text-xs text-gray-500 p-1 text-center break-words">
                              {file.name}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(file);
                            }}
                            className="absolute top-1 right-1 bg-white rounded-full p-1 shadow hover:bg-gray-200 cursor-pointer"
                          >
                            <X className="w-3 h-3 text-gray-600" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </Dropzone>
        </CardContent>

        <CardFooter className="flex gap-2 justify-end">
          <Link href="/onboarding/preference">
            <Button className="cursor-pointer">Back</Button>
          </Link>
          <Button
            onClick={handleUpload}
            disabled={files.length === 0 || uploading || files.length < 3}
            className="px-6 py-2 text-white rounded-lg disabled:bg-gray-300 w-fit cursor-pointer"
          >
            {uploading ? "Uploading..." : "Finish setup"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Page;
