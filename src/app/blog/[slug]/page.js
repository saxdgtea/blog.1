'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import RelatedPosts from '../../../components/blog/RelatedPosts';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import SEOHead from '../../../components/common/SEOHead';
import { postsAPI, searchAPI } from '../../../lib/api';
import { formatDate, getReadingTimeText, getImageUrl } from '../../../lib/utils';
import toast from 'react-hot-toast';
import { FaClock, FaEye, FaUser, FaCalendar, FaTag } from 'react-icons/fa';

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.slug) {
      fetchPost();
    }
  }, [params.slug]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getBySlug(params.slug);
      
      if (response.success) {
        setPost(response.data);
        
        // Fetch related posts
        const relatedRes = await searchAPI.related(response.data._id, 3);
        setRelatedPosts(relatedRes.data || []);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      toast.error('Post not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The post you're looking for doesn't exist.</p>
          <a href="/" className="btn btn-primary">
            Back to Home
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={post.title}
        description={post.excerpt}
        image={getImageUrl(post.coverImage)}
        type="article"
      />
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <article className="bg-white">
            <div className="container mx-auto px-4 py-12">
              {/* Breadcrumb */}
              <nav className="text-sm text-gray-500 mb-6">
                <a href="/" className="hover:text-primary">Home</a>
                <span className="mx-2">/</span>
                <a href={`/category/${post.category?.slug}`} className="hover:text-primary">
                  {post.category?.name}
                </a>
                <span className="mx-2">/</span>
                <span className="text-gray-700">{post.title}</span>
              </nav>

              {/* Post Header */}
              <header className="max-w-4xl mx-auto text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  {post.title}
                </h1>

                <div className="flex flex-wrap items-center justify-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <FaUser className="text-primary" />
                    <span>{post.author?.name}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <FaCalendar className="text-primary" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <FaClock className="text-primary" />
                    <span>{getReadingTimeText(post.readingTime)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <FaEye className="text-primary" />
                    <span>{post.viewCount} views</span>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="mt-6">
                  
                    href={`/category/${post.category?.slug}`}
                    className="inline-block px-4 py-2 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: post.category?.color + '20',
                      color: post.category?.color
                    }}
                  <a>
                    {post.category?.name}
                  </a>
                </div>
              </header>

              {/* Cover Image */}
              {post.coverImage && (
                <div className="max-w-4xl mx-auto mb-12">
                  <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden">
                    <Image
                      src={getImageUrl(post.coverImage)}
                      alt={post.coverImage?.alt || post.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              )}

              {/* Post Content */}
              <div className="max-w-3xl mx-auto">
                <div
                  className="blog-content prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="mt-12 pt-8 border-t">
                    <div className="flex items-center gap-3 flex-wrap">
                      <FaTag className="text-gray-400" />
                      {post.tags.map((tag) => (
                        
                          key={tag._id}
                          href={`/tag/${tag.slug}`}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition"
                        >
                          #{tag.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Author Card */}
                <div className="mt-12 p-6 bg-gray-50 rounded-xl">
                  <div className="flex items-start gap-4">
                    {post.author?.avatar ? (
                      <Image
                        src={post.author.avatar}
                        alt={post.author.name}
                        width={80}
                        height={80}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
                        {post.author?.name?.charAt(0)}
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{post.author?.name}</h3>
                      <p className="text-gray-600">
                        {post.author?.bio || 'Passionate writer and content creator.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                  <RelatedPosts posts={relatedPosts} />
                </div>
              </div>
            )}
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
}