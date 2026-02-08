export interface Video {
  title: string;
  mediaUrl: string;
  mediaType: string;
  thumbnailUrl: string;
  slug: string;
  duration?: string;
}

export interface Category {
  slug: string;
  name: string;
  iconUrl: string;
}

export interface VideoCategory {
  category: Category;
  contents: Video[];
}
