"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import SearchBar from "../../components/search/SearchBar";
import SearchResults from "../../components/search/SearchResults";
import { searchAPI } from "../../lib/api";
import toast from "react-hot-toast";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState({
    posts: [],
    categories: [],
    tags: [],
  });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(query);

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (term) => {
    if (!term || term.trim().length === 0) {
      setResults({ posts: [], categories: [], tags: [] });
      return;
    }

    try {
      setLoading(true);
      const response = await searchAPI.global(term);

      if (response.success) {
        setResults(response.data);
      }
    } catch (error) {
      console.error("Search error:", error);
      toast.error("Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    window.history.pushState({}, "", `/search?q=${encodeURIComponent(term)}`);
    performSearch(term);
  };

  const totalResults =
    (results.posts?.length || 0) +
    (results.categories?.length || 0) +
    (results.tags?.length || 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          {/* Search Header */}
          <div className="max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl font-bold mb-6 text-center">Search</h1>
            <SearchBar
              initialValue={searchTerm}
              onSearch={handleSearch}
              autoFocus
            />
          </div>

          {/* Search Results */}
          {searchTerm && (
            <div className="max-w-5xl mx-auto">
              {loading ? (
                <div className="text-center py-12">
                  <div className="spinner mx-auto"></div>
                  <p className="mt-4 text-gray-600">Searching...</p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="text-gray-600">
                      {totalResults > 0 ? (
                        <>
                          Found <strong>{totalResults}</strong> result
                          {totalResults !== 1 ? "s" : ""} for{" "}
                          <strong>{searchTerm}</strong>
                        </>
                      ) : (
                        <>
                          No results found for <strong>{searchTerm}</strong>
                        </>
                      )}
                    </p>
                  </div>

                  <SearchResults results={results} query={searchTerm} />
                </>
              )}
            </div>
          )}

          {!searchTerm && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Enter a search term to find posts, categories, and tags
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
