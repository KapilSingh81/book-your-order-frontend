/** '+91 141 400 0000' -> 'tel:+911414000000' */
export const telLink = (phone: string): string => `tel:${phone.replace(/[^\d+]/g, '')}`;
