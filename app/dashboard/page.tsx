'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, FileText, Clock, CheckCircle, Archive } from 'lucide-react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({ draft: 0, published: 0, archived: 0 });
  const [recentArticles, setRecentArticles] = useState([]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch('/api/articles?my=true')
        .then(res => res.json())
        .then(data => {
          setRecentArticles(data.slice(0, 5));
          setStats({
            draft: data.filter((a: any) => a.status === 'DRAFT').length,
            published: data.filter((a: any) => a.status === 'PUBLISHED').length,
            archived: data.filter((a: any) => a.status === 'ARCHIVED').length,
          });
        });
    }
  }, [session]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container-custom">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tableau de bord</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Bienvenue, {session?.user?.name}</p>
          </div>
          <Link
            href="/dashboard/articles/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouvel article
          </Link>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Brouillons</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.draft}</p>
              </div>
              <FileText className="h-10 w-10 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Publiés</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.published}</p>
              </div>
              <CheckCircle className="h-10 w-10 text-green-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Archivés</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.archived}</p>
              </div>
              <Archive className="h-10 w-10 text-gray-500 dark:text-gray-400" />
            </div>
          </div>
        </div>

        {/* Recent Articles */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Articles récents</h2>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {recentArticles.length === 0 ? (
              <div className="p-6 text-center text-gray-500 dark:text-gray-400">
                Aucun article. Commencez à écrire !
              </div>
            ) : (
              recentArticles.map((article: any) => (
                <div key={article.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                  <Link href={`/dashboard/articles/${article.id}`}>
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{article.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {new Date(article.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        article.status === 'PUBLISHED' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                        article.status === 'DRAFT' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                        'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                      }`}>
                        {article.status === 'PUBLISHED' ? 'Publié' :
                         article.status === 'DRAFT' ? 'Brouillon' : 'Archivé'}
                      </span>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}