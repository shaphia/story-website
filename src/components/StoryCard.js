import React from 'react';
import { Link } from 'react-router-dom';

const StoryCard = ({ story }) => {
  return (
    <div className="story-card">
      <h3>{story.title}</h3>
      <p>{story.excerpt}</p>
      <div className="meta">
        <span>{story.author} • {story.date}</span>
        <span>{story.readTime}</span>
      </div>
      <Link to={`/story/${story.id}`}>
        <button className="read-more">Read More</button>
      </Link>
    </div>
  );
};

export default StoryCard;

