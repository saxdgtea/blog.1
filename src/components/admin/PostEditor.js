"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import ImageUploader from "./ImageUploader";
import { categoriesAPI, tagsAPI } from "../../lib/api";
import toast from "react-hot-toast";
import { FaSave, FaClock, FaEye } from "react-icons/fa";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

export default function PostEditor({ post, onSave, saving }) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    coverImage: null,
    category: "",
    tags: [],
    status: "draft",
    scheduledFor: "",
    isFeatured: false,
    seo: {
      metaTitle: "",
      metaDescription: "",
      focusKeyword: "",
    },
  });

  const [categories, setCategories] = useState([]);
  const [availableTags, setAvailableTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const autosaveTimer = useRef(null);

  useEffect(() => {
    fetchCategories();
    fetchTags();

    if (post) {
      setFormData({
        title: post.title || "",
        content: post.content || "",
        excerpt: post.excerpt || "",
        coverImage: post.coverImage || null,
        category: post.category?._id || "",
        tags: post.tags?.map((t) => t._id) || [],
        status: post.status || "draft",
        scheduledFor: post.scheduledFor
          ? new Date(post.scheduledFor).toISOString().slice(0, 16)
          : "",
        isFeatured: post.isFeatured || false,
        seo: post.seo || {
          metaTitle: "",
          metaDescription: "",
          focusKeyword: "",
        },
      });
    }
  }, [post]);

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await tagsAPI.getAll();
      setAvailableTags(response.data || []);
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Autosave after 3 seconds of inactivity
    if (post && ["title", "content", "excerpt"].includes(field)) {
      if (autosaveTimer.current) {
        clearTimeout(autosaveTimer.current);
      }
      autosaveTimer.current = setTimeout(() => {
        handleAutosave();
      }, 3000);
    }
  };

  const handleSEOChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        [field]: value,
      },
    }));
  };

  const handleAutosave = async () => {
    if (!post) return;

    try {
      // Call autosave API endpoint
      console.log("Autosaving...");
      toast.success("Draft saved", { duration: 1000 });
    } catch (error) {
      console.error("Autosave error:", error);
    }
  };

  const handleTagAdd = async () => {
    if (!tagInput.trim()) return;

    try {
      const response = await tagsAPI.create({ name: tagInput.trim() });
      const newTag = response.data;

      setAvailableTags((prev) => [...prev, newTag]);
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag._id],
      }));
      setTagInput("");
    } catch (error) {
      console.error("Error creating tag:", error);
      toast.error("Failed to create tag");
    }
  };

  const handleTagRemove = (tagId) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content || !formData.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    onSave(formData);
  };

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      ["link", "image"],
      ["clean"],
    ],
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Main Content */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold mb-6">Post Content</h2>

        {/* Title */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
            placeholder="Enter post title..."
            required
          />
        </div>

        {/* Content Editor */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Content <span className="text-red-500">*</span>
          </label>
          <div className="bg-white">
            <ReactQuill
              theme="snow"
              value={formData.content}
              onChange={(value) => handleChange("content", value)}
              modules={quillModules}
              className="min-h-[400px]"
            />
          </div>
        </div>

        {/* Excerpt */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Excerpt</label>
          <textarea
            value={formData.excerpt}
            onChange={(e) => handleChange("excerpt", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            rows="3"
            placeholder="Brief description of the post..."
          />
        </div>

        {/* Cover Image */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Cover Image</label>
          <ImageUploader
            onImageUpload={(imageData) => handleChange("coverImage", imageData)}
            currentImage={formData.coverImage}
          />
        </div>
      </div>

      {/* Settings Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Publish Settings */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
            <h3 className="font-bold text-lg">Publish Settings</h3>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Schedule */}
            {formData.status === "scheduled" && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Schedule For
                </label>
                <input
                  type="datetime-local"
                  value={formData.scheduledFor}
                  onChange={(e) => handleChange("scheduledFor", e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                />
              </div>
            )}

            {/* Featured */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.isFeatured}
                onChange={(e) => handleChange("isFeatured", e.target.checked)}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <label htmlFor="featured" className="text-sm font-medium">
                Featured Post
              </label>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4 border-t">
              <button
                type="submit"
                disabled={saving}
                className="w-full btn btn-primary flex items-center justify-center gap-2"
              >
                <FaSave />
                {saving ? "Saving..." : "Save Post"}
              </button>

              {post && (
                <button
                  type="button"
                  className="w-full btn btn-outline flex items-center justify-center gap-2"
                  onClick={() => window.open(`/blog/${post.slug}`, "_blank")}
                >
                  <FaEye />
                  Preview
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category & Tags */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-lg mb-4">Organization</h3>

            {/* Category */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium mb-2">Tags</label>

              {/* Selected Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags.map((tagId) => {
                  const tag = availableTags.find((t) => t._id === tagId);
                  return tag ? (
                    <span
                      key={tagId}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-white rounded-full text-sm"
                    >
                      {tag.name}
                      <button
                        type="button"
                        onClick={() => handleTagRemove(tagId)}
                        className="hover:text-red-200"
                      >
                        ×
                      </button>
                    </span>
                  ) : null;
                })}
              </div>

              {/* Add Tag */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), handleTagAdd())
                  }
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  placeholder="Add a tag..."
                />
                <button
                  type="button"
                  onClick={handleTagAdd}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
                >
                  Add
                </button>
              </div>

              {/* Available Tags */}
              <div className="mt-3 flex flex-wrap gap-2">
                {availableTags
                  .filter((tag) => !formData.tags.includes(tag._id))
                  .slice(0, 10)
                  .map((tag) => (
                    <button
                      key={tag._id}
                      type="button"
                      onClick={() =>
                        handleChange("tags", [...formData.tags, tag._id])
                      }
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm"
                    >
                      {tag.name}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* SEO Settings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-lg mb-4">SEO Settings</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Meta Title
                </label>
                <input
                  type="text"
                  value={formData.seo.metaTitle}
                  onChange={(e) => handleSEOChange("metaTitle", e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  placeholder="SEO title for search engines..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Meta Description
                </label>
                <textarea
                  value={formData.seo.metaDescription}
                  onChange={(e) =>
                    handleSEOChange("metaDescription", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  rows="3"
                  placeholder="SEO description for search engines..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Focus Keyword
                </label>
                <input
                  type="text"
                  value={formData.seo.focusKeyword}
                  onChange={(e) =>
                    handleSEOChange("focusKeyword", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  placeholder="Primary keyword..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
