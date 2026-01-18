import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "@/utils/blogApi";
import { Textarea } from "../ui/textarea";
import ErrorText from "../Errors/ErrorText";
import { Image, Loader2 } from "lucide-react";

const AVAILABLE_CATEGORIES = [
  "FINANCE",
  "TECH",
  "CAREER",
  "EDUCATION",
  "GENERAL",
];

function BlogUpload() {
  const qc = useQueryClient();
  const [error, setError] = useState({});
  const [imagePreview, setImagePreview] = useState("");
  const [categories, setCategories] = useState([]);
  

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogs"] });
      setError({});
    },
    onError: () => {
      setError({ form: "Failed to create blog. Please try again." })
      setTimeout(() => setError({}), 2000)
    }
  });

  const validateForm = (data) => {
    const err = {};
    if (!data.title.trim()) err.title = "Title is required";
    if (!data.description.trim()) err.description = "Description is required";
    if (!data.coverImage.trim()) err.coverImage = "Cover image URL is required";
    if (!data.content.trim()) err.content = "Content cannot be empty";
    if (!data.category.length) err.category = "Select at least one category";
    return err;
  };

  const toggleCategory = (cat) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const data = {
      title: form.title.value,
      description: form.description.value,
      coverImage: form.coverImage.value,
      content: form.content.value,
      category: categories,
      date: new Date().toISOString(),
    };

    const validationErrors = validateForm(data);
    if (Object.keys(validationErrors).length) {
      setError(validationErrors);
      return;
    }

    mutation.mutate(data);
    form.reset();
    setCategories([]);
    setImagePreview("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-6">
      {error.form && (
        <div className="bg-red-100 text-red-500 p-3 rounded-md relative overflow-hidden">
          {error.form}
          <span className="absolute w-full h-1 bg-red-600 left-0 bottom-0 animate-progress"></span>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label htmlFor="title">Name</label>
          <Input name="title" placeholder="Blog title" />
          {error.title && <ErrorText>{error.title}</ErrorText>}
        </div>
        <div className="space-y-1">
          <label htmlFor="description">Description</label>
          <Input name="description" placeholder="Short summary" />
          {error.description && <ErrorText>{error.description}</ErrorText>}
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="coverImage">Cover Image URL</label>
        <Input
          name="coverImage"
          placeholder="https://example.com/image.jpg"
          onChange={(e) => setImagePreview(e.target.value)}
        />
        <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden border">
          {imagePreview ? (
            <img
              src={imagePreview}
              className="absolute inset-0 w-full h-full object-cover"
              onError={() => setImagePreview("")}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center flex-col">
              <Image size={48} className="text-blue-400" />
              <span>Image preview</span>
            </div>
          )}
        </div>
        {error.coverImage && <ErrorText>{error.coverImage}</ErrorText>}
      </div>
      <div className="space-y-2">
        <label htmlFor="">Categories</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {AVAILABLE_CATEGORIES.map((cat) => {
            const active = categories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium
                  transition
                  ${
                    active
                      ? "bg-blue-600 text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  }
                `}
              >
                {cat.toLowerCase()}
              </button>
            );
          })}
        </div>
        {error.category && <ErrorText>{error.category}</ErrorText>}
      </div>
      <div className="space-y-1">
        <label htmlFor="content">Content</label>
        <Textarea
          name="content"
          rows={7}
          placeholder="Write your blog content here..."
        />
        {error.content && <ErrorText>{error.content}</ErrorText>}
      </div>
      <Button
        type="submit"
        disabled={mutation.isPending}
        className="w-full sm:w-auto"
      >
        {mutation.isPending ? (
          <>
            Publishing
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          </>
        ) : (
          "Publish blog"
        )}
      </Button>
    </form>
  );
}

export default BlogUpload;
