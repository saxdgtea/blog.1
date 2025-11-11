"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchBar from "../search/SearchBar";
import { FaBars, FaTimes, FaSearch, FaUser } from "react-icons/fa";
import { isAuthenticated, isAdmin } from "../../lib/auth";

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);

  useEffect(() => {
    setIsAuth(isAuthenticated());
    setIsAdminUser(isAdmin());
  }, []);

  const handleSearch = (query) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            BlogPlatform
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition"
            >
              Home
            </Link>
            <Link
              href="/search"
              className="text-gray-700 hover:text-primary transition"
            >
              Explore
            </Link>
            {isAuth && isAdminUser && (
              <Link
                href="/admin"
                className="text-gray-700 hover:text-primary transition"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
              aria-label="Search"
            >
              <FaSearch className="text-gray-600" />
            </button>

            {/* User Menu */}
            {isAuth ? (
              <Link
                href="/admin"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
              >
                <FaUser />
                <span>Dashboard</span>
              </Link>
            ) : (
              <Link
                href="/admin/login"
                className="hidden md:block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
              >
                Login
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar (Desktop) */}
        {searchOpen && (
          <div className="hidden md:block py-4 border-t">
            <SearchBar onSearch={handleSearch} autoFocus />
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/search"
              className="block px-4 py-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Explore
            </Link>
            {isAuth && isAdminUser && (
              <Link
                href="/admin"
                className="block px-4 py-2 hover:bg-gray-100 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin
              </Link>
            )}
            {!isAuth && (
              <Link
                href="/admin/login"
                className="block px-4 py-2 bg-primary text-white rounded-lg text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </nav>

          {/* Mobile Search */}
          <div className="container mx-auto px-4 pb-4">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      )}
    </header>
  );
}
