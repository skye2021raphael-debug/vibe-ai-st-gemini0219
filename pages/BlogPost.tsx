
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DEFAULT_POSTS } from '../constants';
import { getPoeticSummary } from '../services/geminiService';
import { BlogPost as IBlogPost } from '../types';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<IBlogPost | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const foundPost = DEFAULT_POSTS.find(p => p.id === id);
    if (foundPost) setPost(foundPost);
    // Scroll to top
    window.scrollTo(0, 0);
  }, [id]);

  const handleAiSummary = async () => {
    if (!post || aiSummary) return;
    setLoadingAi(true);
    const summary = await getPoeticSummary(post.content);
    setAiSummary(summary);
    setLoadingAi(false);
  };

  if (!post) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl text-slate-500 italic mb-8">找不到這篇文章呢...</h2>
        <Link to="/" className="text-emerald-600 underline">回到首頁</Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto space-y-12">
      {/* Header */}
      <header className="space-y-6 text-center">
        <Link to="/posts" className="text-emerald-600 text-sm hover:underline">← 返回列表</Link>
        <div className="flex justify-center gap-4 text-xs font-bold text-slate-400">
          <span className="px-2 py-1 bg-rose-50 text-rose-500 rounded-full">{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
          {post.title}
        </h1>
      </header>

      {/* Cover Image */}
      <div className="rough-border border-2 border-slate-800 overflow-hidden shadow-xl">
        <img src={post.coverImage} alt={post.title} className="w-full object-cover max-h-[500px]" />
      </div>

      {/* Content */}
      <div className="prose prose-emerald prose-lg mx-auto text-slate-700 leading-relaxed whitespace-pre-wrap font-light">
        {post.content}
      </div>

      {/* AI Assistant Section */}
      <div className="bg-emerald-50/50 p-8 border-2 border-slate-800 rough-border space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-emerald-800 flex items-center gap-2">
            <span className="text-2xl">🤖</span> AI 文學助手
          </h3>
          <button 
            onClick={handleAiSummary}
            disabled={loadingAi || !!aiSummary}
            className={`text-sm px-4 py-2 rounded-full border-2 border-emerald-800 transition-all ${
              aiSummary ? 'bg-emerald-100 text-emerald-800' : 'bg-white hover:bg-emerald-100'
            }`}
          >
            {loadingAi ? '靈感醞釀中...' : aiSummary ? '導讀已生成' : '生成導讀'}
          </button>
        </div>
        
        {aiSummary && (
          <div className="pt-4 border-t border-emerald-200">
            <p className="italic text-emerald-900 leading-relaxed handwritten text-xl">
              「{aiSummary}」
            </p>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center py-12 border-t-2 border-dashed border-slate-200">
        <Link to="/" className="text-slate-400 hover:text-emerald-600">回首頁</Link>
        <div className="flex gap-4">
          <button className="w-10 h-10 flex items-center justify-center border-2 border-slate-800 rounded-full hover:bg-rose-50 transition-colors">❤</button>
          <button className="w-10 h-10 flex items-center justify-center border-2 border-slate-800 rounded-full hover:bg-blue-50 transition-colors">✉</button>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
