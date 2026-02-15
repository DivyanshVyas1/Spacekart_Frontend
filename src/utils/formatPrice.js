/**
 * Formats a price value to currency string
 * @param {number} price - Price value
 * @param {string} currency - Currency symbol (default: '$')
 * @param {string} interval - Rental interval ('monthly', 'hourly', 'daily')
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, currency = '$', interval = '') => {
  if (price === null || price === undefined) return '';
  
  const formattedPrice = `${currency}${price}`;
  
  if (!interval) return formattedPrice;
  
  const intervalMap = {
    monthly: '/mo',
    hourly: '/hr',
    daily: '/day',
  };
  
  return `${formattedPrice}${intervalMap[interval] || ''}`;
};

/**
 * Formats price range
 * @param {number} minPrice - Minimum price
 * @param {number} maxPrice - Maximum price
 * @param {string} currency - Currency symbol
 * @param {string} interval - Rental interval
 * @returns {string} Formatted price range
 */
export const formatPriceRange = (minPrice, maxPrice, currency = '$', interval = '') => {
  if (minPrice === null || maxPrice === null) return '';
  return `${formatPrice(minPrice, currency, interval)} - ${formatPrice(maxPrice, currency, interval)}`;
};
