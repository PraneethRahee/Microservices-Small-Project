import React from 'react';
import Comment from './Comment';
import axios from 'axios';

const CommentsSection = ({ postId, comments, commentInputs, onCommentChange, onCommentSubmit }) => {
  return (
    <div className="comments-section">
      <h4>Comments</h4>
      {comments && comments.length > 0 ? (
        <div className="comments-list">
          {comments.map(comment => (
            <Comment key={comment.id} comment={comment} />
          ))}
        </div>
      ) : (
        <p>No comments yet. Be the first to comment!</p>
      )}
      
      <form onSubmit={(e) => onCommentSubmit(e, postId)} className="comment-form">
        <input
          type="text"
          value={commentInputs[postId] || ''}
          onChange={(e) => onCommentChange(postId, e.target.value)}
          placeholder="Add a comment"
          className="comment-input"
        />
        <button type="submit" className="comment-button">Post Comment</button>
      </form>
    </div>
  );
};

export default CommentsSection;