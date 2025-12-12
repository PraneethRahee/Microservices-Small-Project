import React from 'react';

const Comment = ({ comment }) => {
  const getDisplayContent = () => {
    if (comment.status === 'approved') {
      return comment.content;
    } else if (comment.status === 'pending') {
      return 'The comment is awaiting moderation';
    } else if (comment.status === 'rejected') {
      return comment.content;
    }
    return comment.content; // Default fallback
  };

  const getCommentClass = () => {
    if (comment.status === 'pending') {
      return 'comment-item pending';
    } else if (comment.status === 'rejected') {
      return 'comment-item rejected';
    }
    return 'comment-item';
  };

  return (
    <div className={getCommentClass()}>
      <p>{getDisplayContent()}</p>
      {comment.status && (
        <span className="comment-status">{comment.status}</span>
      )}
    </div>
  );
};

export default Comment;