
import React from 'react';
import PostCard from '../components/PostCard';
import { DEFAULT_POSTS, BLOG_SUBTITLE } from '../constants';

const Home: React.FC = () => {
  const featuredPosts = DEFAULT_POSTS.slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-24 space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-800 handwritten">
          你好，這裡是<span className="text-emerald-600">春之物語</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 tracking-widest font-light italic">
          {BLOG_SUBTITLE}
        </p>
        <div className="flex justify-center pt-8">
          <div className="w-16 h-1 bg-emerald-300 rounded-full"></div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="space-y-12">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 flex items-center justify-center bg-yellow-100 rounded-full text-lg">✨</span>
            最近的紀錄
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Decorative Banner */}
      <section className="bg-rose-50 border-4 border-dashed border-rose-200 rough-border p-12 text-center">
        <p className="text-2xl text-rose-800 handwritten mb-4 italic">
          "生活不是為了趕路，而是為了感受路邊的風景。"
        </p>
        <p className="text-slate-500 text-sm">—— 春之物語</p>
      </section>
    </div>
  );
};

export default Home;
