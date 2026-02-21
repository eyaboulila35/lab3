// 1️ What kind of content does Hacker News display?
// Hacker News shows tech-related news, articles, and discussions posted by its users.

// 2️ What information do you usually see for each post?
// - Title of the article
// - URL/link to the article
// - Author who posted it
// - Popularity points (upvotes)
// - Number of comments




/*
Each story object should have these properties:

title → string, the article title
url → string, link to the article
author → string, username who posted
objectID → string/number, unique identifier
points → number, popularity score
num_comments → number of comments

- React key: Use objectID
  Reason: React uses keys to efficiently update and identify each element in a list.

- Why realistic for an API:
  - APIs return structured data like this (JSON)
  - Each object has all info needed to render UI
  - The unique ID allows React to track each story
*/


const stories = [
  {
    objectID: '1',
    title: 'React 18 Released',
    url: 'https://reactjs.org/blog/2022/03/29/react-v18.html',
    author: 'dan_abramov',
    points: 120,
    num_comments: 45,
  },
  {
    objectID: '2',
    title: 'JavaScript ES2026 Features',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    author: 'js_dev',
    points: 95,
    num_comments: 30,
  },
];


function App() {
  return (
    <div>
      {stories.map((story) => (
        <div key={story.objectID}>
          <h3>
            <a href={story.url} target="_blank" rel="noopener noreferrer">
              {story.title}
            </a>
          </h3>
          <p>Author: {story.author}</p>
          <span>Points: {story.points} | </span>
          <span>Comments: {story.num_comments}</span>
        </div>
      ))}
    </div>
  );
}


// objectID is better than index because:
// - Index can change if items are added/removed
// - objectID is unique and stable
// React uses keys to track which elements changed, added, or removed


stories.push({
  objectID: '3',
  title: 'TypeScript 5.5 Released',
  url: 'https://www.typescriptlang.org/docs/',
  author: 'ts_user',
  points: 80,
  num_comments: 12,
});

// Increase points
stories[0].points += 10;



/*
- map() is essential for rendering lists because it returns a new array of JSX elements.
- objectID is the correct key because it uniquely identifies each story.
- When replacing fake data with Hacker News API:
  - We will fetch data asynchronously
  - The array will be dynamic
  - Keys and rendering logic remain the same
*/