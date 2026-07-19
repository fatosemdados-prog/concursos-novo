'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
  };
}

export default function FeedNoticias() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const siteUrl = 'https://fiibrasil.com';

  const carregarPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${siteUrl}/wp-json/wp/v2/posts?_embed&per_page=6&page=${page}`);
      
      if (res.ok) {
        const novosPosts = await res.json();
        setPosts((prev) => [...prev, ...novosPosts]);
        setPage((prev) => prev + 1);
      }
    } catch (error) {
      console.error("Erro ao carregar posts:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    carregarPosts();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => {
          const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
          return (
            <Link href={`/${post.slug}`} key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              {imageUrl && (
                <div className="h-48 relative">
                  <Image src={imageUrl} alt={post.title.rendered} fill className="object-cover" />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 leading-tight" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                <div className="text-sm text-gray-600 line-clamp-3" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} />
              </div>
            </Link>
          );
        })}
      </div>
      
      <div className="mt-10 text-center">
        <button 
          onClick={carregarPosts}
          disabled={loading}
          className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors"
        >
          {loading ? 'Carregando...' : 'Carregar mais notícias'}
        </button>
      </div>
    </div>
  );
}