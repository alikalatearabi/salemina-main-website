import { useEffect, useState } from 'react';
import { Button } from 'antd';
import BlogCard from './blogCard';
import defaultImage from '../../assets/images/blog.jpg';
import './style.scss';

interface WPPost {
    id: number;
    title: { rendered: string };
    excerpt: { rendered: string };
    link: string;
    _embedded?: {
        'wp:featuredmedia'?: Array<{ source_url: string }>;
    };
}

const BlogSkeleton = () => (
    <div className="blogCardLink skeletonCard">
        <div className="blogCard">
            <div className="blogCardImage skeleton-box"></div>
            <div className="blogCardText">
                <div className="skeleton-title skeleton-box"></div>
                <div className="skeleton-desc skeleton-box"></div>
                <div className="skeleton-desc skeleton-box" style={{ width: '60%' }}></div>
                <div className="skeleton-more skeleton-box"></div>
            </div>
        </div>
    </div>
);

export default function Blog() {
    const [posts, setPosts] = useState<WPPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('https://salemina.com/blog/wp-json/wp/v2/posts?_embed&per_page=4');
                const data = await response.json();
                setPosts(data);
                setLoading(false);
            } catch (error) {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    const stripHtml = (html: string) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return doc.body.textContent || "";
    };

    return (
        <div className="blog" id="blogSection">
            <div className="blogWrapper">
                <div className="blogHeader">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <div className="blogTitleWrapper">
                            <h2>بلاگ</h2>
                        </div>
                        <a href="https://salemina.com/blog/" target="_blank" rel="noopener noreferrer" className="blogButtonWrapper">
                            <Button type="primary" className="blogTitleButton">مشاهده همه</Button>
                        </a>
                    </div>
                    <p className="blogSubTitle">جدیدترین مطالب وبلاگ سالمینا را از اینجا دنبال کنید.</p>
                </div>
                <div className="blogCardsWrapper">
                    {loading ? (
                        <>
                            <BlogSkeleton />
                            <BlogSkeleton />
                            <BlogSkeleton />
                            <BlogSkeleton />
                        </>
                    ) : (
                        posts.map((post) => {
                            const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || defaultImage;
                            
                            return (
                                <BlogCard
                                    key={post.id}
                                    link={post.link}
                                    image={imageUrl}
                                    title={post.title.rendered}
                                    description={stripHtml(post.excerpt.rendered)}
                                />
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}