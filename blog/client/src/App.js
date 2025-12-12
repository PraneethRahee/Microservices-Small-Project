import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import PostForm from './components/PostForm';
import PostList from './components/PostList';

function App() {
  const [posts, setPosts] = useState({});
  const [title, setTitle] = useState('');
  const [comments, setComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    axios.get('http://localhost:4000/posts')
      .then(response => {
        setPosts(response.data);
        Object.keys(response.data).forEach(postId => {
          axios.get(`http://localhost:4001/posts/${postId}/comments`)
            .then(commentResponse => {
              setComments(prevComments => ({
                ...prevComments,
                [postId]: commentResponse.data
              }));
            })
            .catch(error => console.error(`Error fetching comments for post ${postId}:`, error));
        });
      })
      .catch(error => console.error('Error fetching posts:', error));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    axios.post('http://localhost:4000/posts', { title })
      .then(response => {
        const newPost = response.data;
        setPosts(prevPosts => ({ ...prevPosts, [newPost.id]: newPost }));
        setComments(prevComments => ({ ...prevComments, [newPost.id]: [] }));
        setTitle('');
      })
      .catch(error => console.error('Error creating post:', error));
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleCommentChange = (postId, value) => {
    setCommentInputs(prevInputs => ({
      ...prevInputs,
      [postId]: value
    }));
  };

  const handleCommentSubmit = (e, postId) => {
    e.preventDefault();
    const content = commentInputs[postId];
    if (!content || !content.trim()) return;

    axios.post(`http://localhost:4001/posts/${postId}/comments`, { content })
      .then(response => {
        setComments(prevComments => ({
          ...prevComments,
          [postId]: response.data
        }));
        setCommentInputs(prevInputs => ({
          ...prevInputs,
          [postId]: ''
        }));
      })
      .catch(error => console.error('Error creating comment:', error));
  };

  const handleClearAll = () => {
    // Clear all posts
    setPosts({});
    // Clear all comments
    setComments({});
    // Clear all comment inputs
    setCommentInputs({});
    
    // Note: In a real application, you would also make API calls to delete
    // all posts and comments from the server, but since the microservices
    // don't have delete endpoints, we're only clearing the local state
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Create Post</h1>
      </header>
      
      <PostForm 
        title={title}
        onTitleChange={handleTitleChange}
        onSubmit={handleSubmit}
      />
      
      <div className="posts-container">
        <div className="posts-header">
          <h2>My Posts</h2>
          {Object.keys(posts).length > 0 && (
            <button onClick={handleClearAll} className="clear-button">Clear All</button>
          )}
        </div>
        {Object.keys(posts).length > 0 ? (
          <PostList
            posts={posts}
            comments={comments}
            commentInputs={commentInputs}
            onCommentChange={handleCommentChange}
            onCommentSubmit={handleCommentSubmit}
          />
        ) : (
          <p>No posts yet. Create your first post above!</p>
        )}
      </div>
    </div>
  );
}

export default App;
