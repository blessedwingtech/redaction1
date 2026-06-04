export interface User {
  id: string
  email: string
  name: string
  role: 'ADMIN' | 'EDITOR' | 'REVIEWER'
  createdAt: Date
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string | null
  content: string
  imageUrl: string | null
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  authorId: string
  publishedAt: Date | null
  createdAt: Date
  updatedAt: Date
  author?: User
}

export interface ArticleFormData {
  title: string
  slug: string
  excerpt: string
  content: string
  imageUrl: string
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
}