'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import { ArrowLeft, Save, Send, Sprout, Eye, Info, Tag } from 'lucide-react';
import { SmartEditor } from '@/components/editor/SmartEditor';
import { SmartBlockLibrary } from '@/components/editor/SmartBlockLibrary';

// Liste des catégories disponibles
const CATEGORIES = [
  { value: 'actualites', label: '📰 Actualités', color: 'blue' },
  { value: 'economie', label: '💼 Économie', color: 'emerald' },
  { value: 'technologie', label: '💻 Technologie', color: 'purple' },
  { value: 'sante', label: '❤️ Santé', color: 'red' },
  { value: 'international', label: '🌍 International', color: 'indigo' },
  { value: 'science', label: '🔬 Science', color: 'yellow' },
  { value: 'culture', label: '🎨 Culture', color: 'pink' },
  { value: 'tendances', label: '📈 Tendances', color: 'violet' },
];

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [articleId, setArticleId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('actualites');
  const [slug, setSlug] = useState('');
  const [articleStatus, setArticleStatus] = useState('DRAFT');
  const [wordCount, setWordCount] = useState(0);

  // Récupérer l'ID depuis la Promise params
  useEffect(() => {
    params.then(resolvedParams => {
      setArticleId(resolvedParams.id);
    });
  }, [params]);

  // Charger l'article existant
  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
    if (status === 'authenticated' && articleId) {
      fetch(`/api/articles/${articleId}`)
        .then(res => res.json())
        .then(data => {
          setTitle(data.title || '');
          setExcerpt(data.excerpt || '');
          setContent(data.content || '');
          setCategory(data.category || 'actualites');
          setSlug(data.slug || '');
          setArticleStatus(data.status || 'DRAFT');
          updateWordCount(data.content || '');
        })
        .catch(err => console.error('Erreur chargement:', err));
    }
  }, [status, articleId, router]);

  const updateWordCount = (text: string) => {
    const words = text.replace(/<[^>]*>/g, '').trim().split(/\s+/);
    setWordCount(words.length === 1 && words[0] === '' ? 0 : words.length);
  };

  const handleSubmit = async (statusValue: 'DRAFT' | 'PUBLISHED' | 'SEED') => {
    if (!title.trim()) {
      toast.error('Veuillez ajouter un titre');
      return;
    }
    
    if (!articleId) return;
    setLoading(true);

    const res = await fetch(`/api/articles/${articleId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        title, 
        excerpt, 
        content, 
        category,
        status: statusValue 
      })
    });

    if (res.ok) {
      const messages = {
        DRAFT: 'Brouillon sauvegardé',
        PUBLISHED: 'Article publié !',
        SEED: 'Article publié en "Graine" 🌱'
      };
      toast.success(messages[statusValue]);
      router.push('/dashboard');
    } else {
      toast.error('Erreur lors de la sauvegarde');
    }
    setLoading(false);
  };

  // Compter les mots à chaque changement de contenu
  useEffect(() => {
    updateWordCount(content);
  }, [content]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pt-16">
      {/* Barre d'outils supérieure */}
      <div className="sticky top-16 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                href="/dashboard" 
                className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm font-medium">Retour au dashboard</span>
              </Link>
              {wordCount > 0 && (
                <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                  <Eye className="h-3 w-3" />
                  <span>{wordCount} mots</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                <Info className="h-3 w-3 text-blue-500" />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Édition en cours
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contenu principal */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Zone titre */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Titre de l'article"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold w-full bg-transparent border-0 focus:outline-none focus:ring-0 placeholder:text-gray-300 dark:placeholder:text-gray-700 text-gray-900 dark:text-white p-0"
          />
          <div className="mt-2 h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
        </div>
        
        {/* Sélecteur de catégorie */}
        <div className="mb-8">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Catégorie
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === cat.value
                    ? `bg-gradient-to-r from-${cat.color}-500 to-${cat.color}-600 text-white shadow-md`
                    : `bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700`
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Chapô */}
        <div className="mb-8">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block">
            Chapô
          </label>
          <textarea
            placeholder="Une brève description de l'article qui apparaîtra dans les aperçus..."
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="text-base text-gray-600 dark:text-gray-300 w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none p-4 transition-all"
            rows={3}
          />
        </div>
        
        {/* Éditeur enrichi */}
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block">
            Contenu
          </label>
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <SmartEditor 
              content={content} 
              onChange={(newContent) => {
                setContent(newContent);
                updateWordCount(newContent);
              }}
            />
          </div>
        </div>
        
        {/* SmartBlocks */}
        <div className="flex justify-end">
          <SmartBlockLibrary onInsertBlock={(block) => {
            const newContent = content + block.html;
            setContent(newContent);
            updateWordCount(newContent);
          }} />
        </div>
      </div>
      
      {/* Barre d'actions fixe */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 shadow-lg">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={() => handleSubmit('DRAFT')}
              disabled={loading}
              className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium"
            >
              <Save className="h-4 w-4" />
              Sauvegarder
            </button>
            
            <button
              onClick={() => handleSubmit('SEED')}
              disabled={loading}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all flex items-center justify-center gap-2 font-medium shadow-sm hover:shadow-md"
            >
              <Sprout className="h-4 w-4" />
              {articleStatus === 'SEED' ? 'Mettre à jour la "Graine"' : 'Publier en "Graine"'}
            </button>
            
            <button
              onClick={() => handleSubmit('PUBLISHED')}
              disabled={loading || !title.trim() || !content.trim()}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
              {articleStatus === 'PUBLISHED' ? 'Mettre à jour' : 'Publier'}
            </button>
          </div>
        </div>
      </div>
      
      <div className="h-28" />
    </div>
  );
}