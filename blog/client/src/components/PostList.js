import React from 'react';
import Post from './Post';

const PostList = ({ posts, comments, commentInputs, onCommentChange, onCommentSubmit }) => {
  return (
    <div className="posts-list">
      {Object.values(posts).map(post => (
        <Post 
          key={post.id}
          post={post}
          comments={comments}
          commentInputs={commentInputs}
          onCommentChange={onCommentChange}
          onCommentSubmit={onCommentSubmit}
        />
      ))}
    </div>
  );
};

export default PostList;