/**
 * Generic utility functions for filtering and sorting data
 */

/**
 * Filters an array by multiple conditions
 * @param {Array} data - Array to filter
 * @param {Object} conditions - Object with key-value pairs to match
 * @returns {Array} Filtered array
 */
export const filterBy = (data, conditions) => {
  return data.filter(item => {
    return Object.entries(conditions).every(([key, value]) => item[key] === value);
  });
};

/**
 * Sorts an array by a date property
 * @param {Array} data - Array to sort
 * @param {string} dateKey - Property key containing the date
 * @param {string} order - 'asc' or 'desc' (default: 'asc')
 * @returns {Array} Sorted array
 */
export const sortByDate = (data, dateKey = 'createdAt', order = 'asc') => {
  const sorted = [...data].sort((a, b) => {
    const dateA = new Date(a[dateKey]);
    const dateB = new Date(b[dateKey]);
    return order === 'asc' ? dateA - dateB : dateB - dateA;
  });
  return sorted;
};

/**
 * Filters and sorts data by date in one operation
 * Common pattern used across the app for comments, posts, etc.
 * @param {Array} data - Array to process
 * @param {Object} filterConditions - Conditions to filter by
 * @param {string} dateKey - Date property to sort by
 * @param {string} order - Sort order ('asc' or 'desc')
 * @returns {Array} Filtered and sorted array
 */
export const filterAndSortByDate = (data, filterConditions, dateKey = 'createdAt', order = 'asc') => {
  const filtered = filterBy(data, filterConditions);
  return sortByDate(filtered, dateKey, order);
};
