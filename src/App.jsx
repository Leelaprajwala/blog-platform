import { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");

  const addPost = () => {
    if (title.trim() === "") return;

    setPosts([
      ...posts,
      {
        title,
        comments: [],
      },
    ]);

    setTitle("");
  };

  const addComment = (index) => {
    if (comment.trim() === "") return;

    const updatedPosts = [...posts];

    updatedPosts[index].comments.push(comment);

    setPosts(updatedPosts);

    setComment("");
  };

  return (
    <div className="container">
      <h1>Blog Platform</h1>

      <input
        type="text"
        placeholder="Enter blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addPost}>
        Add Post
      </button>

      {posts.map((post, index) => (
        <div key={index}>
          <h2>{post.title}</h2>

          <input
            type="text"
            placeholder="Add comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button onClick={() => addComment(index)}>
            Comment
          </button>

          <ul>
            {post.comments.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;