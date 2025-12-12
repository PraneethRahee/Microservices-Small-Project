import React from 'react';
import CommentsSection from './CommentsSection';

const Post = ({ post, comments, commentInputs, onCommentChange, onCommentSubmit }) => {
  return (
    <div key={post.id} className="post-item">
      <h3>{post.title}</h3>
      {post.content && <p>{post.content}</p>}
      
      <CommentsSection 
        postId={post.id}
        comments={comments[post.id]}
        commentInputs={commentInputs}
        onCommentChange={onCommentChange}
        onCommentSubmit={onCommentSubmit}
      />
    </div>
  );
};

export default Post;