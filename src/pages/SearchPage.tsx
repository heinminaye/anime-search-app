import React, { useEffect, useState } from "react";
import { Input, Pagination, Alert, Empty, Button } from "antd";
import { SearchOutlined, CalendarOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { setQuery, searchAnimeAsync, clearResults } from "../store/searchSlice";
import { useDebounce } from "../hooks/useDebounce";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import type { Anime } from "../types/anime";

const SearchPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { query, results, loading, error, pagination } = useAppSelector(
    (state) => state.search
  );

  const [localQuery, setLocalQuery] = useState(query);
  const debouncedQuery = useDebounce(localQuery, 300);

  const popularCategories = [
    "Action",
    "Adventure",
    "Comedy",
    "Drama",
    "Fantasy",
    "Romance",
    "Sci-Fi",
    "Slice of Life",
    "Sports",
    "Mystery",
  ];

  // Clear results when input cleared
  useEffect(() => {
    if (!debouncedQuery.trim()) dispatch(clearResults());
  }, [debouncedQuery, dispatch]);

  useEffect(() => {
    dispatch(setQuery(debouncedQuery));
  }, [debouncedQuery, dispatch]);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      dispatch(searchAnimeAsync({ query: debouncedQuery, page: 1 }));
    }
  }, [debouncedQuery, dispatch]);

  const handlePageChange = (page: number) => {
    if (debouncedQuery.trim())
      dispatch(searchAnimeAsync({ query: debouncedQuery, page }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalQuery(value);
    if (!value.trim()) dispatch(clearResults());
  };

  const handleClearSearch = () => {
    setLocalQuery("");
    dispatch(clearResults());
  };

  const handleCategorySearch = (category: string) => {
    setLocalQuery(category);
  };

  const SkeletonCard = () => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden animate-pulse h-[400px] flex flex-col">
      <div className="w-full aspect-3/4 bg-gray-200"></div>
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-end">
        <div className="h-5 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-4/5"></div>
        <div className="flex gap-2 mt-3">
          <div className="h-6 bg-gray-200 rounded w-16"></div>
          <div className="h-6 bg-gray-200 rounded w-14"></div>
        </div>
        <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
          <div className="h-4 bg-gray-200 rounded w-20"></div>
          <div className="h-6 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    </div>
  );

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-600";
    if (score >= 7) return "text-yellow-600";
    if (score >= 6) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-3 sm:flex-shrink-0"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">AE</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                AnimeExplorer
              </span>
            </Link>

            {/* Search Bar - Takes remaining space */}
            <div className="w-full sm:flex-1">
              <div className="relative max-w-2xl mx-auto">
                <Input
                  style={{
                    fontSize: "14px",
                    height: "38px",
                  }}
                  placeholder="Search anime by title, genre, or studio..."
                  prefix={<SearchOutlined className="text-gray-400" />}
                  value={localQuery}
                  onChange={handleSearchChange}
                  allowClear
                  disabled={loading}
                  className="rounded-lg border-gray-300 hover:border-blue-400 focus:border-blue-500 w-full"
                />
                {loading && (
                  <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Error */}
        {error && !error.includes('CANCELLED') && (
          <div className="mb-6">
            <Alert
              message="Search Error"
              description={error}
              type="error"
              showIcon
              closable
              className="rounded-lg border-l-4 border-red-500"
            />
          </div>
        )}

        {/* Search Results Info */}
        {debouncedQuery && results.length > 0 && (
          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-600">
              Found{" "}
              <span className="font-semibold text-blue-600">
                {pagination.total}
              </span>{" "}
              results for
              <span className="font-medium text-gray-900 ml-1">
                "{debouncedQuery}"
              </span>
            </p>
            <div className="text-sm text-gray-500">
              Page {pagination.currentPage} of {pagination.lastVisiblePage}
            </div>
          </div>
        )}

        {/* Empty / Initial Stage: Show Categories */}
        {!debouncedQuery && !loading && (
          <div className="text-center py-8">
            <div className="max-w-2xl mx-auto mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Discover Amazing Anime
              </h1>
              <p className="text-gray-600 text-lg">
                Search through thousands of anime series or explore popular
                categories
              </p>
            </div>

            <h2 className="text-xl font-semibold mb-6 text-gray-800">
              Popular Categories
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-8">
              {popularCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySearch(cat)}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 flex items-center justify-center font-medium text-gray-700 hover:text-blue-600 hover:border-blue-300 hover:scale-105"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skeleton Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Anime Grid */}
        {!loading && results.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
              {results.map((anime: Anime) => (
                <Link
                  key={anime.mal_id}
                  to={`/anime/${anime.mal_id}`}
                  className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-[400px] hover:border-blue-300"
                >
                  {/* Image */}
                  <div className="relative w-full h-48 overflow-hidden bg-gray-100">
                    <img
                      src={anime.images.jpg.large_image_url}
                      alt={anime.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/300x400/6B7280/FFFFFF?text=No+Image";
                      }}
                    />

                    {/* Score Badge */}
                    {anime.score && (
                      <div
                        className={`absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-1 rounded text-sm font-semibold ${getScoreColor(
                          anime.score
                        )} border flex items-center gap-1`}
                      >
                        ⭐{anime.score}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-semibold text-gray-900 line-clamp-2 mb-3 text-sm group-hover:text-blue-600 transition-colors leading-tight">
                        {anime.title}
                      </h3>

                      {/* Genres */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {anime.genres.slice(0, 2).map((genre) => (
                          <span
                            key={genre.mal_id}
                            className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                          >
                            {genre.name}
                          </span>
                        ))}
                        {anime.genres.length > 2 && (
                          <span className="inline-block bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded">
                            +{anime.genres.length - 2}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-xs text-gray-500">
                        <CalendarOutlined className="mr-1 text-gray-400" />
                        <span>{anime.year || "TBA"}</span>
                        <span className="mx-2">•</span>
                        <span>
                          {anime.episodes ? `${anime.episodes} eps` : "? eps"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-100">
                        <span
                          className={`px-2 py-1 rounded font-medium ${
                            anime.status === "Finished Airing"
                              ? "bg-green-100 text-green-700"
                              : anime.status === "Currently Airing"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {anime.status.split(" ")[0]}
                        </span>
                        <span className="text-gray-500">{anime.type}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination.lastVisiblePage > 1 && (
              <div className="flex justify-center">
                <Pagination
                  current={pagination.currentPage}
                  total={pagination.total}
                  pageSize={24}
                  onChange={handlePageChange}
                  showSizeChanger={false}
                  showQuickJumper
                  showTotal={(total, range) =>
                    `${range[0]}-${range[1]} of ${total} items`
                  }
                  className="custom-pagination"
                />
              </div>
            )}
          </>
        )}

        {/* No Results */}
        {!loading && debouncedQuery && results.length === 0 && (
          <div className="text-center py-12">
            <Empty
              description={
                <div>
                  <p className="text-gray-600 text-lg mb-2">
                    No results found for "{debouncedQuery}"
                  </p>
                  <p className="text-gray-500">
                    Try different keywords or browse popular categories
                  </p>
                </div>
              }
              styles={{ image: { height: 100 } }}
            />

            <div className="flex justify-center gap-3 mt-6">
              <Button
                onClick={handleClearSearch}
                type="primary"
                className="bg-blue-600 border-blue-600 rounded-lg font-medium h-10 px-6"
              >
                Clear Search
              </Button>
              <Button
                onClick={() => handleCategorySearch("Action")}
                className="rounded-lg font-medium border-gray-300 h-10 px-6"
              >
                Browse Popular
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SearchPage;
