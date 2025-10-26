# Story Website

A beautiful and modern story website built with React.js, featuring a collection of engaging short stories with a responsive design.

## Features

- **Modern UI Design**: Beautiful gradient backgrounds and card-based layout
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Story Navigation**: Browse through a collection of stories with easy navigation
- **Story Details**: Read full stories with detailed content and metadata
- **React Router**: Smooth navigation between story list and individual stories

## Stories Included

1. **The Mysterious Lighthouse** - A mystery story about discovering secrets in an abandoned lighthouse
2. **The Last Garden** - A science fiction tale about preserving nature in a dystopian future
3. **The Clockmaker's Daughter** - A fantasy story about repairing time itself
4. **The Library of Lost Voices** - A magical realism story about books that can speak

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your system.

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── StoryCard.js      # Individual story card component
│   ├── StoryList.js      # Story grid/list component
│   └── StoryDetail.js    # Full story detail view
├── data/
│   └── stories.js        # Sample story data
├── App.js                # Main app component with routing
├── index.js              # React app entry point
└── index.css             # Global styles
```

## Technologies Used

- **React 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **CSS3** - Modern styling with gradients and animations
- **HTML5** - Semantic markup

## Customization

### Adding New Stories

To add new stories, edit the `src/data/stories.js` file and add new story objects with the following structure:

```javascript
{
  id: 5,
  title: "Your Story Title",
  excerpt: "Brief description of your story...",
  content: "Full story content here...",
  author: "Author Name",
  date: "2024-01-20",
  readTime: "5 min read",
  category: "Genre"
}
```

### Styling

The main styles are in `src/index.css`. You can customize:
- Color scheme by modifying the gradient backgrounds
- Typography by changing font families and sizes
- Layout by adjusting grid and spacing properties
- Animations by modifying transition effects

## License

This project is open source and available under the MIT License.

