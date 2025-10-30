"use client";

import { useState, useCallback, useEffect } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Large } from "@/components/ui/Typography";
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

const Page = () => {
  const [files, setFiles] = useState<FileWithPath[]>([]);
  const [uploading, setUploading] = useState(false);
  const [update, setUpdate] = useState(1);

  // Placeholder for user's uploaded images
  const [libraryImages, setLibraryImages] = useState<string[]>([]);
  const [dbImages, setDbImages] = useState<any>([]);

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
    const getImages = async () => {
      const response = await axios.get("/api/getImages");
      console.log("response: ", response.data.data);

      const urls = response.data.data.map((item) => item.url);
      console.log(urls);
      setLibraryImages(urls);
      setDbImages(response.data.data);
    };
    getImages();
  }, [update]);

  useEffect(() => {
    return () => {
      files.forEach((file) => URL.revokeObjectURL((file as any).preview));
    };
  }, [files]);

  const removeFile = (file: FileWithPath) => {
    setFiles((prev) => prev.filter((f) => f !== file));
  };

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

      toast("Image saved", {
        description: "The image has been successfully saved",
        duration: 4000,
      });
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    console.log(id);
    try {
      const response = await axios.delete("/api/deleteImage", {
        data: { id: id },
      });
      console.log(response);

      setUpdate((prev) => (prev += 1));
      toast("Image deleted", {
        description: "The image has been successfully deleted",
        duration: 4000,
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-8 bg-gray-50">
      <Card className="flex flex-col h-full pt-8 px-8">
        <Large className="mb-6">Image Library</Large>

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

        <Button
          onClick={handleUpload}
          disabled={files.length === 0 || uploading}
          className="px-6 py-2 text-white rounded-lg disabled:bg-gray-300 w-fit cursor-pointer"
        >
          {uploading ? "Uploading..." : "Upload Images"}
        </Button>

        {/* User Image Library */}
        <Card className="mt-10 p-6">
          <h2 className="text-lg font-semibold mb-4">Uploaded Images</h2>
          <div className="grid grid-cols-4 gap-4">
            {dbImages.map((image, index) => (
              <div
                key={index}
                className="min-h-[250px] h-full flex items-center justify-center "
              >
                <div className="w-full max-h-fit group relative">
                  <img
                    src={image.url}
                    alt={`Library image ${index + 1}`}
                    className="object-contain w-full h-full"
                  />
                  <div
                    className="absolute inset-0 bg-black/50 opacity-0 
               group-hover:opacity-100 transition-opacity duration-100"
                  ></div>
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
               opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Dialog>
                      <DialogTrigger>
                        <Trash2
                          size={35}
                          className="cursor-pointer text-destructive"
                          // x
                        />
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Delete Image?</DialogTitle>
                          <DialogDescription>
                            This action is permanent and cannot be undone. The
                            image will be removed and will no longer be
                            available for post creation. You can reupload it
                            anytime if needed.
                          </DialogDescription>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button
                                variant={"destructive"}
                                className="cursor-pointer"
                                onClick={() => handleDelete(image.id)}
                              >
                                Delete
                              </Button>
                            </DialogClose>
                          </DialogFooter>
                        </DialogHeader>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Card>
    </div>
  );
};

export default Page;
