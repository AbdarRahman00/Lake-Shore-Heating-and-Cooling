/**
 * Merges conditional class names together
 */
export function cn(...inputs: (string | undefined | null | boolean | Record<string, boolean>)[]) {
  const classes: string[] = [];
  
  for (const input of inputs) {
    if (!input) continue;
    
    if (typeof input === 'string') {
      classes.push(input);
    } else if (typeof input === 'object') {
      for (const [key, value] of Object.entries(input)) {
        if (value) {
          classes.push(key);
        }
      }
    }
  }
  
  return classes.join(' ');
}

/**
 * Formats a number as a currency string
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Generates a mock quick local dispatch time for SEO pages
 */
export function getMockDispatchTime(cityName: string): string {
  const hashes = cityName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const minutes = 15 + (hashes % 25); // 15 to 40 mins
  return `${minutes} minutes`;
}
