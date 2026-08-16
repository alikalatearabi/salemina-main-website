import React from 'react';
import JustifyText from '../JustifyText/justifyText';

interface BlogCardProps {
  image: string;
  title: string;
  description: string;
  link: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ image, title, description, link }) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="blogCardLink"> 
      <div className="blogCard">
        <img src={image} alt="blogCardImage" className="blogCardImage" />
        <div className="blogCardText">
          <h3 dangerouslySetInnerHTML={{ __html: title }}></h3>
          <JustifyText text={description} className="blogDesc" />
          <div className="blogShowMore">
            <span>مشاهده بیشتر</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </div>
        </div>
      </div>
    </a>
  );
};

export default BlogCard;