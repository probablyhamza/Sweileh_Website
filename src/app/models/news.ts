export interface NewsArticle {
    id: string;          // Firestore document ID
  title: string;
  summary: string;     // Short text for the thumbnail caption
  content: string;     // Full article content (can be HTML)
  thumbnailUrl: string;
  createdAt: any; 
}
