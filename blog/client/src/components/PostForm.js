import React from 'react';

const PostForm = ({ title, onTitleChange, onSubmit }) => {
  return (
    <div className="create-post-container">
      <h2>Title</h2>
      <form onSubmit={onSubmit} className="post-form">
        <input
          type="text"
          value={title}
          onChange={onTitleChange}
          placeholder="Enter post title"
          className="title-input"
        />
        <button type="submit" className="create-button">Create Post</button>
      </form>
    </div>
  );
};

export default PostForm;