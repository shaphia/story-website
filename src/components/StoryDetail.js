import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { stories } from '../data/stories';

const StoryDetail = () => {
  const { id } = useParams();
  const story = stories.find(s => s.id === parseInt(id));

  if (!story) {
    return (
      <div className="container">
        <div className="story-detail">
          <h1>Story Not Found</h1>
          <p>The story you're looking for doesn't exist.</p>
          <Link to="/">
            <button className="back-button">Back to Stories</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/">
        <button className="back-button">← Back to Stories</button>
      </Link>
      <div className="story-detail">
        <h1>{story.title}</h1>
        <div className="meta">
          By {story.author} • {story.date} • {story.readTime} • {story.category}
        </div>
        <div className="content">
          {story.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryDetail;

