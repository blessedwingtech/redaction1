'use client';

import { useEffect, useState } from 'react';
import { use } from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/categories/${slug}`)
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const categoryNames: Record<string, string> = {
    actualites: 'Actualités',
    economie: 'Économie',
    technologie: 'Technologie',
    sante: 'Santé',
    international: 'International',
    science: 'Science',
    culture: 'Culture',
    tendances: 'Tendances'
  };

  const categoryName = categoryNames[slug] || slug;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
        <div className="container-custom text-center">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
      <div className="container-custom">
        <div className="mb-8">
          <Link href="/categories" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4" />
            Toutes les catégories
          </Link>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-8 font-playfair text-gray-900 dark:text-white">
          {categoryName}
        </h1>

        {articles.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">Aucun article dans cette catégorie pour le moment.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: any) => (
              <Link key={article.id} href={`/articles/${article.slug}`}>
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition">
                  <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{article.title}</h2>
                  <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {article.author?.name || 'Anonyme'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(article.publishedAt)}
                    </span>
                  </div>
                  {article.excerpt && (
                    <p className="text-gray-600 dark:text-gray-400 line-clamp-2">{article.excerpt}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
