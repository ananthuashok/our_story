/**
 * Resolves a media path stored relative to public/ (e.g. 'media/photos/cover.jpg')
 * so assets work under both root domains and subpath static hosting (BASE_URL).
 */
export function mediaUrl(relativePath: string): string {
  const cleaned = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleaned}`;
}
