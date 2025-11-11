import { format, formatDistanceToNow } from "date-fns";

/**
 * Utility Functions
 * Common helper functions used throughout the app
 */

/**
 * Format date
 */
export const formatDate = (date, formatStr = "MMM dd, yyyy") => {
  return format(new Date(date), formatStr);
};

/**
 * Format relative time
 */
export const formatRelativeTime = (date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

/**
 * Truncate text
 */
export const truncate = (text, length = 100) => {
  if (!text) return "";
  if (text.length <= length) return text;
  return text.substring(0, length).trim() + "...";
};

/**
 * Strip HTML tags
 */
export const stripHtml = (html) => {
  if (typeof window === "undefined") return html;
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
};

/**
 * Generate excerpt from content
 */
export const generateExcerpt = (content, length = 160) => {
  const text = stripHtml(content);
  return truncate(text, length);
};

/**
 * Debounce function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function
 */
export const throttle = (func, limit = 300) => {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Class names helper
 */
export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

/**
 * Get reading time text
 */
export const getReadingTimeText = (minutes) => {
  if (minutes < 1) return "Less than a minute";
  if (minutes === 1) return "1 min read";
  return `${minutes} min read`;
};

/**
 * Format number with commas
 */
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

/**
 * Get initials from name
 */
export const getInitials = (name) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Copy to clipboard
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error("Copy failed:", error);
    return false;
  }
};

/**
 * Generate color from string
 */
export const generateColorFromString = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = Math.floor(
    Math.abs((Math.sin(hash) * 16777215) % 1) * 16777215
  );
  return "#" + color.toString(16).padStart(6, "0");
};

/**
 * Validate email
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Scroll to top
 */
export const scrollToTop = (smooth = true) => {
  if (typeof window !== "undefined") {
    window.scrollTo({
      top: 0,
      behavior: smooth ? "smooth" : "auto",
    });
  }
};

/**
 * Get image URL
 */
export const getImageUrl = (image) => {
  if (!image) return "/placeholder.jpg";
  if (typeof image === "string") return image;
  return image.url || "/placeholder.jpg";
};

/**
 * Handle API error
 */
export const handleApiError = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return "An unexpected error occurred";
};
