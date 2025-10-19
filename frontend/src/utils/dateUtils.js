/**
 * Formats a date string into a human-readable relative time format
 * @param {string} dateString - ISO date string to format
 * @returns {string} Formatted date string (e.g., "5m ago", "2h ago", "3d ago")
 */
export const formatDate = (dateString) => {
  const postDate = new Date(dateString);
  const now = new Date();
  const diffMs = now - postDate;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return postDate.toLocaleDateString();
};
