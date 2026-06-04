'use client';

import { useEffect, useState } from 'react';
import { use } from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, Eye, Clock } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function ArticleSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/articles/public?slug=${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Article non trouvé');
        return res.json();
      })
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400">Chargement de l'article...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20">
        <div className="container-custom text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Article non trouvé</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            L'article que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  // Calcul du temps de lecture
  const wordCount = article.content?.replace(/<[^>]*>/g, '').split(/\s+/).length || 0;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <article className="container-custom max-w-4xl py-12">
        {/* Navigation */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </div>

        {/* En-tête */}
        <header className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-playfair text-gray-900 dark:text-white">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {article.author?.name || 'Anonyme'}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {readingTime} min de lecture
            </span>
          </div>
          
          {article.excerpt && (
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 italic border-l-4 border-blue-500 pl-4">
              {article.excerpt}
            </p>
          )}
        </header>

        {/* Image */}
        {article.imageUrl && (
          <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
            <img 
              src={article.imageUrl} 
              alt={article.title} 
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* Contenu */}
        <div 
          className="prose prose-lg dark:prose-invert max-w-none
            prose-headings:font-playfair prose-headings:text-gray-900 dark:prose-headings:text-white
            prose-p:text-gray-600 dark:prose-p:text-gray-300
            prose-a:text-blue-600 dark:prose-a:text-blue-400
            prose-strong:text-gray-900 dark:prose-strong:text-white
            prose-li:text-gray-600 dark:prose-li:text-gray-300
            prose-blockquote:border-l-blue-500 prose-blockquote:text-gray-500 dark:prose-blockquote:text-gray-400"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </footer>
      </article>
    </div>
  );
}