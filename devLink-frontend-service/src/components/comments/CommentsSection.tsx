import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { Comment } from '../../types';
import CommentItem from './CommentItem';
import Input from '../ui/Input';
import Button from '../ui/Button';
import toast from 'react-hot-toast';

interface CommentsSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
  onLikeComment: (commentId: string) => void;
  onDislikeComment: (commentId: string) => void;
  onReplyToComment: (commentId: string, content: string) => void;
  onLikeReply: (replyId: string) => void;
  onDislikeReply: (replyId: string) => void;
}

const CommentsSection: React.FC<CommentsSectionProps> = ({
  comments,
  onAddComment,
  onLikeComment,
  onDislikeComment,
  onReplyToComment,
  onLikeReply,
  onDislikeReply,
}) => {
  const [showComments, setShowComments] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalComments = comments.reduce((total, comment) => {
    return total + 1 + comment.replies.length;
  }, 0);

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    try {
      await onAddComment(newComment);
      setNewComment('');
      toast.success('Comment posted!');
    } catch (error) {
      toast.error('Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-6"
    >
      {/* Comments Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-4"
      >
        <div className="flex items-center space-x-2">
          <MessageCircle className="w-5 h-5 text-primary-400" />
          <h3 className="text-lg font-semibold text-white">
            Comments ({totalComments})
          </h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors"
        >
          {showComments ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          <span>{showComments ? 'Hide' : 'Show'} Comments</span>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            {/* Add Comment Form */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 rounded-lg p-4 border border-gray-700"
            >
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-semibold">Y</span>
                </div>
                <div className="flex-1">
                  <Input
                    placeholder="Write a comment..."
                    value={newComment}
                    onChange={setNewComment}
                    type="textarea"
                    className="mb-3"
                  />
                  <div className="flex justify-end">
                    <Button
                      onClick={handleSubmitComment}
                      disabled={!newComment.trim() || isSubmitting}
                      loading={isSubmitting}
                      size="sm"
                      className="flex items-center space-x-2"
                    >
                      <Send size={16} />
                      <span>Post Comment</span>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Comments List */}
            {comments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <MessageCircle className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400">No comments yet. Be the first to comment!</p>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {comments.map((comment) => (
                  <motion.div key={comment._id} variants={itemVariants}>
                    <CommentItem
                      comment={comment}
                      onReply={onReplyToComment}
                      onLike={onLikeComment}
                      onDislike={onDislikeComment}
                      onReplyLike={onLikeReply}
                      onReplyDislike={onDislikeReply}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CommentsSection; 