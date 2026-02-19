
import React, { useState } from 'react';
import PostCard from '../components/PostCard';
import { DEFAULT_POSTS } from '../constants';

const BlogList: React.FC = () => {
  const [filter, setFilter] = useState('全部');
  const categories = ['全部', ...Array.from(new Set(DEFAULT_POSTS.map(p => p.category)))];

  const filteredPosts = filter === '全部' 
    ? DEFAULT_POSTS 
    : DEFAULT_POSTS.filter(p => p.category === filter);

  return (
    <div className="space-y-12">
      <header className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-slate-800 handwritten">日誌集錦</h2>
        <p className="text-slate-500 italic">每一篇，都是一個午後的靜謐。</p>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full border-2 border-slate-800 text-sm font-medium transition-all ${
              filter === cat 
                ? 'bg-emerald-400 text-white shadow-[4px_4px_0_0_rgba(0,0,0,1)]' 
                : 'bg-white text-slate-600 hover:bg-emerald-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-24 text-slate-400">
          <p className="text-xl italic">目前這個分類還沒有文章呢...</p>
        </div>
      )}
    </div>
  );
};

export default BlogList;
