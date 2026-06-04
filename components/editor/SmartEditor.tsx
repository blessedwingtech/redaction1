'use client';

import { useState, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { Bold, Italic, List, ListOrdered, Quote, Undo, Redo } from 'lucide-react';

interface SmartEditorProps {
  content: string;
  onChange: (content: string) => void;
  articleId?: string;
}

export function SmartEditor({ content, onChange, articleId }: SmartEditorProps) {
  const [isMounted, setIsMounted] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Commencez à écrire votre article... Utilisez / pour ajouter des blocs intelligents',
      }),
    ],
    content: content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg dark:prose-invert max-w-none focus:outline-none min-h-[500px] p-4',
      },
    },
  });

  // 🔄 SYNCHRONISATION : Quand le contenu change de l'extérieur, mettre à jour l'éditeur
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Sauvegarde locale
  useEffect(() => {
    if (!editor) return;
    
    const interval = setInterval(() => {
      if (editor && content) {
        localStorage.setItem(`article-draft-${articleId || 'new'}`, editor.getHTML());
        console.log('📝 Brouillon sauvegardé localement');
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [editor, content, articleId]);

  if (!isMounted || !editor) {
    return <div className="p-4 text-gray-500">Chargement de l'éditeur...</div>;
  }

  return (
    <div className="border rounded-lg bg-white dark:bg-gray-800">
      {/* Barre d'outils */}
      <div className="border-b p-2 flex gap-1 flex-wrap">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${editor.isActive('bold') ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
          type="button"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${editor.isActive('italic') ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
          type="button"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${editor.isActive('bulletList') ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
          type="button"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${editor.isActive('orderedList') ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
          type="button"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${editor.isActive('blockquote') ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
          type="button"
        >
          <Quote className="h-4 w-4" />
        </button>
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <button
          onClick={() => editor.chain().focus().undo().run()}
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          type="button"
        >
          <Undo className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          type="button"
        >
          <Redo className="h-4 w-4" />
        </button>
      </div>

      {/* Zone d'édition */}
      <EditorContent editor={editor} />
    </div>
  );
}