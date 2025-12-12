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
    axios.get('http://localhost:4002/posts')
      .then(response => {
        const postsData = response.data.posts;
        setPosts(postsData);
        
        const commentsData = {};
        Object.keys(postsData).forEach(postId => {
          commentsData[postId] = postsData[postId].comments || [];
        });
        setComments(commentsData);
      })
      .catch(error => console.error('Error fetching posts from query-service:', error));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    axios.post('http://localhost:4000/posts', { title })
      .then(response => {
        axios.get('http://localhost:4002/posts')
          .then(queryResponse => {
            const postsData = queryResponse.data.posts;
            setPosts(postsData);
            
            const commentsData = {};
            Object.keys(postsData).forEach(postId => {
              commentsData[postId] = postsData[postId].comments || [];
            });
            setComments(commentsData);
          })
          .catch(error => console.error('Error refreshing data from query-service:', error));
        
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
        axios.get('http://localhost:4002/posts')
          .then(queryResponse => {
            const postsData = queryResponse.data.posts;
            setPosts(postsData);
            
            const commentsData = {};
            Object.keys(postsData).forEach(postId => {
              commentsData[postId] = postsData[postId].comments || [];
            });
            setComments(commentsData);
          })
          .catch(error => console.error('Error refreshing data from query-service:', error));
        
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
