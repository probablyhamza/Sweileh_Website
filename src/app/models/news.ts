// // export interface NewsArticle {
// //     id: string;          // Firestore document ID
// //   title: string;
// //   summary: string;     // Short text for the thumbnail caption
// //   content: string;     // Full article content (can be HTML)
// //   thumbnailUrl: string;
// //   createdAt: any; 
// // }
// // موديل الخبر الموحّد
// export interface NewsItem {
//   id: string;
//   title: string;
//   slug: string;
//   excerpt: string;
//   content: string;
//   imageUrl: string;
//   publishedAt: string; // ISO string
//   tags?: string[];
// }

// // ⚠️ alias لتصليح الاستيرادات القديمة:
// // أي ملف كان يستورد NewsArticle رح يشتغل بدون تغيير
// export type NewsArticle = NewsItem;

// export interface News {
//   id: string;
//   title: string;
//   details: string;   // HTML أو نص عادي
//   date: string;      // ISO (yyyy-MM-dd)
//   imageUrl: string;  // Base64 أو URL
//   createdAt: number; // للفرز تنازلي
// }

// مخصص لبطاقات القائمة والهوم
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;       // مقتطف مختصر
  imageUrl: string;      // صورة البطاقة
  publishedAt: Date;     // تاريخ النشر
}

// مخصص لصفحة التفاصيل
export interface NewsArticle {
  id: string;
  title: string;
  content: string;       // HTML كامل
  thumbnailUrl: string;  // صورة داخل صفحة التفاصيل (banner)
  createdAt: any;        // Firestore Timestamp أو Date. في القالب مستخدم createdAt.toDate()
}
