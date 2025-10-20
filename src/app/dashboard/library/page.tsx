"use client";

import { useState, useCallback, useEffect } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Large } from "@/components/ui/Typography";
import { CloudUpload, X } from "lucide-react";
import Dropzone, { FileWithPath } from "react-dropzone";
import { Button } from "@/components/ui/button";

const Page = () => {
  const [files, setFiles] = useState<FileWithPath[]>([]);
  const [uploading, setUploading] = useState(false);

  // Placeholder for user's uploaded images
  const [libraryImages, setLibraryImages] = useState<string[]>([
    "/placeholder1.jpg",
    "/placeholder2.jpg",
    "/placeholder3.jpg",
    "/placeholder4.jpg",
  ]);

  const handleDrop = useCallback((acceptedFiles: FileWithPath[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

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
      const response = await axios.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("Upload success:", response.data);

      // For demo: add uploaded images to library (replace with actual URLs from backend)
      const newImages = files.map((file) => URL.createObjectURL(file));
      setLibraryImages((prev) => [...newImages, ...prev]);

      setFiles([]); // Clear files after upload
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-8 bg-gray-50">
      <Card className="flex flex-col h-full pt-8 px-8">
        <Large className="mb-6">Image Library</Large>

        <Dropzone onDrop={handleDrop} accept={{ "image/*": [] }}>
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
          <h2 className="text-lg font-semibold mb-4">Your Image Library</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {libraryImages.map((src, index) => (
              <div
                key={index}
                className="w-full h-24 border rounded-lg  bg-gray-100 flex items-center justify-center"
              >
                <img
                  src={src}
                  alt={`Library image ${index + 1}`}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </Card>
      </Card>
    </div>
  );
};

export default Page;
