export interface Article {
  id?: string;
  title: {
    en: string;
    ar: string;
  };
  excerpt: {
    en: string;
    ar: string;
  };
  
  pdfUrl?: string;
}