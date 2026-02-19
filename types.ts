
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  coverImage: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}
