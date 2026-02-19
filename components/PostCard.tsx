
import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

interface PostCardProps {
  post: BlogPost;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="group relative bg-white border-2 border-slate-800 rough-border p-6 shadow-[8px_8px_0_0_rgba(16,185,129,0.1)] hover:shadow-[12px_12px_0_0_rgba(16,185,129,0.2)] transition-all transform hover:-translate-y-1">
      <div className="mb-4 overflow-hidden rough-border border-2 border-slate-800 h-48">
        <img 
          src={post.coverImage} 
          alt={post.title} 
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
        />
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold px-2 py-1 bg-rose-100 text-rose-700 rounded-full">{post.category}</span>
          <span className="text-xs text-slate-400">{post.date}</span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 leading-tight group-hover:text-emerald-700">
          {post.title}
        </h3>
        <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>
        <Link 
          to={`/posts/${post.id}`} 
          className="inline-block pt-2 text-emerald-600 font-bold hover:underline handwritten text-lg"
        >
          閱讀更多...
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
