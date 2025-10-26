import React from 'react';
import StoryCard from './StoryCard';
import { stories } from '../data/stories';

const StoryList = () => {
  return (
    <div className="story-grid">
      {stories.map(story => (
        <StoryCard key={story.id} story={story} />
      ))}
    </div>
  );
};

export default StoryList;

