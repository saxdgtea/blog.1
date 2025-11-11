"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PostEditor from "../../../../components/admin/PostEditor";
import { postsAPI } from "../../../../lib/api";
import toast from "react-hot-toast";

export default function CreatePostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const handleSave = async (postData) => {
    try {
      setSaving(true);
      const response = await postsAPI.create(postData);

      if (response.success) {
        toast.success("Post created successfully");
        router.push("/admin/posts");
      }
    } catch (error) {
      console.error("Error creating post:", error);
      toast.error("Failed to create post");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Create New Post</h1>
        <p className="text-gray-600 mt-2">Write and publish your blog post</p>
      </div>

      <PostEditor onSave={handleSave} saving={saving} />
    </div>
  );
}
