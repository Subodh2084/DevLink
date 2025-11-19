import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Reply, MoreVertical, ThumbsDown } from 'lucide-react';
import { Comment, Reply as ReplyType } from '../../types';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface CommentItemProps {
  comment: Comment;
  onReply: (commentId: string, content: string) => void;
  onLike: (commentId: string) => void;
  onDislike: (commentId: string) => void;
  onReplyLike: (replyId: string) => void;
  onReplyDislike: (replyId: string) => void;
}

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  onReply,
  onLike,
  onDislike,
  onReplyLike,
  onReplyDislike,
}) => {
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [likes, setLikes] = useState(comment.likes);
  const [dislikes, setDislikes] = useState(comment.dislikes);

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setIsLiked(true);
      if (isDisliked) {
        setDislikes(prev => prev - 1);
        setIsDisliked(false);
      }
    }
    onLike(comment._id);
  };

  const handleDislike = () => {
    if (isDisliked) {
      setDislikes(prev => prev - 1);
      setIsDisliked(false);
    } else {
      setDislikes(prev => prev + 1);
      setIsDisliked(true);
      if (isLiked) {
        setLikes(prev => prev - 1);
        setIsLiked(false);
      }
    }
    onDislike(comment._id);
  };

  const handleSubmitReply = () => {
    if (replyContent.trim()) {
      onReply(comment._id, replyContent);
      setReplyContent('');
      setShowReplyForm(false);
      setShowReplies(true);
      toast.success('Reply posted!');
    }
  };

  const ReplyItem: React.FC<{ reply: ReplyType }> = ({ reply }) => {
    const [isReplyLiked, setIsReplyLiked] = useState(false);
    const [isReplyDisliked, setIsReplyDisliked] = useState(false);
    const [replyLikes, setReplyLikes] = useState(reply.likes);
    const [replyDislikes, setReplyDislikes] = useState(reply.dislikes);

    const handleReplyLike = () => {
      if (isReplyLiked) {
        setReplyLikes(prev => prev - 1);
        setIsReplyLiked(false);
      } else {
        setReplyLikes(prev => prev + 1);
        setIsReplyLiked(true);
        if (isReplyDisliked) {
          setReplyDislikes(prev => prev - 1);
          setIsReplyDisliked(false);
        }
      }
      onReplyLike(reply._id);
    };

    const handleReplyDislike = () => {
      if (isReplyDisliked) {
        setReplyDislikes(prev => prev - 1);
        setIsReplyDisliked(false);
      } else {
        setReplyDislikes(prev => prev + 1);
        setIsReplyDisliked(true);
        if (isReplyLiked) {
          setReplyLikes(prev => prev - 1);
          setIsReplyLiked(false);
        }
      }
      onReplyDislike(reply._id);
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="ml-8 mt-3 p-3 bg-gray-750 rounded-lg border border-gray-600"
      >
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">
              {reply.authorName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-white font-medium text-sm">{reply.authorName}</span>
              <span className="text-gray-400 text-xs">
                {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
              </span>
            </div>
            <p className="text-gray-300 text-sm mb-2">{reply.content}</p>
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReplyLike}
                className={`flex items-center space-x-1 text-xs transition-colors ${
                  isReplyLiked ? 'text-primary-400' : 'text-gray-400 hover:text-primary-400'
                }`}
              >
                <Heart size={12} fill={isReplyLiked ? 'currentColor' : 'none'} />
                <span>{replyLikes}</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReplyDislike}
                className={`flex items-center space-x-1 text-xs transition-colors ${
                  isReplyDisliked ? 'text-red-400' : 'text-gray-400 hover:text-red-400'
                }`}
              >
                <ThumbsDown size={12} fill={isReplyDisliked ? 'currentColor' : 'none'} />
                <span>{replyDislikes}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-lg p-4 border border-gray-700"
    >
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-sm font-semibold">
            {comment.authorName.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-white font-medium">{comment.authorName}</span>
              <span className="text-gray-400 text-sm">
                {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
              </span>
            </div>
            <button className="text-gray-400 hover:text-white transition-colors">
              <MoreVertical size={16} />
            </button>
          </div>
          
          <p className="text-gray-300 mb-3 leading-relaxed">{comment.content}</p>
          
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLike}
              className={`flex items-center space-x-1 text-sm transition-colors ${
                isLiked ? 'text-primary-400' : 'text-gray-400 hover:text-primary-400'
              }`}
            >
              <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} />
              <span>{likes}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDislike}
              className={`flex items-center space-x-1 text-sm transition-colors ${
                isDisliked ? 'text-red-400' : 'text-gray-400 hover:text-red-400'
              }`}
            >
              <ThumbsDown size={14} fill={isDisliked ? 'currentColor' : 'none'} />
              <span>{dislikes}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="flex items-center space-x-1 text-gray-400 hover:text-primary-400 transition-colors"
            >
              <Reply size={14} />
              <span>Reply</span>
            </motion.button>
            
            {comment.replies.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center space-x-1 text-gray-400 hover:text-primary-400 transition-colors"
              >
                <MessageCircle size={14} />
                <span>{comment.replies.length} replies</span>
              </motion.button>
            )}
          </div>

          {/* Reply Form */}
          <AnimatePresence>
            {showReplyForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4"
              >
                <div className="flex space-x-2">
                  <Input
                    placeholder="Write a reply..."
                    value={replyContent}
                    onChange={setReplyContent}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSubmitReply}
                    disabled={!replyContent.trim()}
                    size="sm"
                  >
                    Reply
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Replies */}
          <AnimatePresence>
            {showReplies && comment.replies.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 space-y-3"
              >
                {comment.replies.map((reply) => (
                  <ReplyItem key={reply._id} reply={reply} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default CommentItem; 