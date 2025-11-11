"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import PostEditor from "../../../../../components/admin/PostEditor";
import LoadingSpinner from "../../../../../components/common/LoadingSpinner";
import { postsAPI } from "../../../../../lib/api";
import toast from "react-hot-toast";

export default function EditPostPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchPost();
    }
  }, [params.id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      // Fetch by ID (you might need to add this endpoint or use slug)
      const response = await postsAPI.getAll({ page: 1, limit: 1 });
      const foundPost = response.data?.find((p) => p._id === params.id);

      if (foundPost) {
        setPost(foundPost);
      } else {
        toast.error("Post not found");
        router.push("/admin/posts");
      }
    } catch (error) {
      console.error("Error fetching post:", error);
      toast.error("Failed to load post");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (postData) => {
    try {
      setSaving(true);
      const response = await postsAPI.update(params.id, postData);

      if (response.success) {
        toast.success("Post updated successfully");
        router.push("/admin/posts");
      }
    } catch (error) {
      console.error("Error updating post:", error);
      toast.error("Failed to update post");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Post Not Found</h2>
        <button
          onClick={() => router.push("/admin/posts")}
          className="btn btn-primary"
        >
          Back to Posts
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Edit Post</h1>
        <p className="text-gray-600 mt-2">Update your blog post</p>
      </div>

      <PostEditor post={post} onSave={handleSave} saving={saving} />
    </div>
  );
}
