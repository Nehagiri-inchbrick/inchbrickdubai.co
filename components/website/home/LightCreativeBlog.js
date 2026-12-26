"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../../../styles/LightCreativeBlog.module.css';
import { imageKitLoader } from '@/helper/Helper';

const fallbacks = [
  {
    slug: 'top-5-off-plan-properties-in-dubai',
    title: 'Top 5 Off-Plan Properties in Dubai',
    shortDesc: 'When it comes to buying a property in Dubai, there are plenty of options. Off-plan properties in Dubai can be bought and sold without the need for…',
    category: { name: 'Market Trends' },
    createdAt: '2025-04-12',
    thumbnail: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'best-real-estate-companies-in-dubai',
    title: 'The Best Real Estate Companies in Dubai',
    shortDesc: 'The real estate industry in Dubai offers incredible opportunities for investors. Discover the top real estate companies in Dubai.',
    category: { name: 'Investment Guide' },
    createdAt: '2025-04-10',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'how-to-get-dubai-golden-visa',
    title: 'How to Get Dubai Golden Visa?',
    shortDesc: 'The UAE Golden Visa offers long-term residency, tax benefits and more. Here’s your step-by-step guide to get started…',
    category: { name: 'Property Guide' },
    createdAt: '2025-04-08',
    thumbnail: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'living-in-dubai-lifestyle-guide',
    title: 'Living in Dubai: The Ultimate Lifestyle Guide',
    shortDesc: 'From world-class dining and shopping to beaches and entertainment, discover what makes Dubai a global lifestyle hub.',
    category: { name: 'Lifestyle' },
    createdAt: '2025-04-05',
    thumbnail: 'https://images.unsplash.com/photo-1582672060674-bc2bd858f07d?auto=format&fit=crop&w=900&q=80',
  },
];

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const isRemote = (src = '') => src.startsWith('http');

const LightCreativeBlog = ({ data }) => {
    const posts = (data && data.length ? data : fallbacks).slice(0, 4);

    return (
        <section className={styles.section}>
            <span className={styles.leaf} aria-hidden="true" />
            <div className={styles.wrap}>
                <div className={styles.header}>
                    <div>
                        <span className={styles.eyebrow}>MARKET INSIGHTS &amp; GUIDES</span>
                        <h2 className={styles.title}>
                            Clarity Before You Commit. <em>Insider Dubai Insights.</em>
                        </h2>
                        <p className={styles.description}>
                            Expert articles, market trends and investment guides to help you make confident, informed decisions.
                        </p>
                    </div>
                    <Link href="/blogs" className={styles.viewAll}>
                        Explore All Articles <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className={styles.grid}>
                    {posts.map((post, index) => {
                        const src = post.thumbnail || post.image || fallbacks[index % fallbacks.length].thumbnail;
                        const remote = isRemote(src);
                        return (
                            <Link href={`/blogs/${post.slug}`} className={styles.card} key={post.slug || index}>
                                <div className={styles.imageWrap}>
                                    <Image
                                        loader={remote ? undefined : imageKitLoader}
                                        src={src}
                                        alt={post.title}
                                        fill
                                        unoptimized={remote}
                                        className={styles.image}
                                        sizes="(max-width: 767px) 100vw, 25vw"
                                    />
                                    <span className={styles.category}>
                                        {post.category?.name || 'Market Trends'}
                                    </span>
                                </div>
                                <div className={styles.body}>
                                    <h3>{post.title}</h3>
                                    <p>
                                        {post.shortDesc || 'Explore the latest market shifts and investment opportunities in Dubai.'}
                                    </p>
                                    <div className={styles.meta}>
                                        <span className={styles.readMore}>Read More</span>
                                        <time>{formatDate(post.createdAt) || 'Apr 12, 2025'}</time>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default LightCreativeBlog;
