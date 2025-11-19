import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, MoreVertical, Code, Tag, Copy, Check } from 'lucide-react';
import { Post } from '../../types';
import { postsAPI } from '../../services/api';
import CommentsSection from '../comments/CommentsSection';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface PostCardProps {
  post: Post;
  onUpdate?: () => void;
  onDelete?: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onUpdate, onDelete }) => {
  const [likes, setLikes] = useState(post.likes);
  const [dislikes, setDislikes] = useState(post.dislikes);
  const [loading, setLoading] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments);

  const handleLike = async () => {
    setLoading(true);
    try {
      const updatedPost = await postsAPI.likePost(post._id);
      setLikes(updatedPost.likes);
      setDislikes(updatedPost.dislikes);
      setIsLiked(!isLiked);
      toast.success(isLiked ? 'Like removed!' : 'Post liked!');
    } catch (error) {
      toast.error('Failed to update post');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postsAPI.deletePost(post._id);
        onDelete?.();
        toast.success('Post deleted successfully');
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Code copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  const sharePost = async () => {
    try {
      await navigator.share({
        title: post.title,
        text: post.body,
        url: window.location.href,
      });
      toast.success('Post shared!');
    } catch (error) {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${post.title}\n\n${post.body}\n\n${window.location.href}`);
      toast.success('Post link copied to clipboard!');
    }
  };

  const handleAddComment = async (content: string) => {
    try {
      // Simulate API call
      const newComment = {
        _id: `comment-${Date.now()}`,
        postId: post._id,
        userId: 'current-user',
        authorName: 'You',
        content,
        likes: 0,
        dislikes: 0,
        replies: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      setComments(prev => [newComment, ...prev]);
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  };

  const handleLikeComment = (commentId: string) => {
    setComments(prev => prev.map(comment => 
      comment._id === commentId 
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    ));
  };

  const handleDislikeComment = (commentId: string) => {
    setComments(prev => prev.map(comment => 
      comment._id === commentId 
        ? { ...comment, dislikes: comment.dislikes + 1 }
        : comment
    ));
  };

  const handleReplyToComment = (commentId: string, content: string) => {
    const newReply = {
      _id: `reply-${Date.now()}`,
      commentId,
      userId: 'current-user',
      authorName: 'You',
      content,
      likes: 0,
      dislikes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setComments(prev => prev.map(comment => 
      comment._id === commentId 
        ? { ...comment, replies: [...comment.replies, newReply] }
        : comment
    ));
  };

  const handleLikeReply = (replyId: string) => {
    setComments(prev => prev.map(comment => ({
      ...comment,
      replies: comment.replies.map(reply => 
        reply._id === replyId 
          ? { ...reply, likes: reply.likes + 1 }
          : reply
      )
    })));
  };

  const handleDislikeReply = (replyId: string) => {
    setComments(prev => prev.map(comment => ({
      ...comment,
      replies: comment.replies.map(reply => 
        reply._id === replyId 
          ? { ...reply, dislikes: reply.dislikes + 1 }
          : reply
      )
    })));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
      className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all duration-200 shadow-lg hover:shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center"
          >
            <span className="text-white font-semibold text-sm">
              {post.name.charAt(0).toUpperCase()}
            </span>
          </motion.div>
          <div>
            <h3 className="text-white font-semibold">{post.name}</h3>
            <p className="text-gray-400 text-sm">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={sharePost}
            className="text-gray-400 hover:text-primary-400 transition-colors"
          >
            <Share2 size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <MoreVertical size={18} />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-white mb-3">{post.title}</h2>
        <p className="text-gray-300 leading-relaxed">{post.body}</p>
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-4"
        >
          {post.tags.map((tag, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-md"
            >
              <Tag size={12} className="mr-1" />
              {tag.tagsName}
            </motion.span>
          ))}
        </motion.div>
      )}

      {/* Code Block */}
      {post.code && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center text-primary-400 hover:text-primary-300 transition-colors"
            >
              <Code size={16} className="mr-2" />
              {showCode ? 'Hide Code' : 'Show Code'}
            </button>
            {showCode && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => copyToClipboard(post.code?.sample || '')}
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </motion.button>
            )}
          </div>
          <AnimatePresence>
            {showCode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-lg overflow-hidden"
              >
                <SyntaxHighlighter
                  language={post.code.language || 'javascript'}
                  style={atomDark}
                  customStyle={{
                    margin: 0,
                    borderRadius: '8px',
                    fontSize: '14px',
                  }}
                >
                  {post.code.sample || ''}
                </SyntaxHighlighter>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
        <div className="flex items-center space-x-6">
          <motion.button
            onClick={handleLike}
            disabled={loading}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`flex items-center space-x-2 transition-colors disabled:opacity-50 ${
              isLiked ? 'text-primary-400' : 'text-gray-400 hover:text-primary-400'
            }`}
          >
            <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
            <span>{likes}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 text-gray-400 hover:text-primary-400 transition-colors"
          >
            <MessageCircle size={18} />
            <span>{comments.length}</span>
          </motion.button>
        </div>

        <div className="flex items-center space-x-2">
          {onUpdate && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onUpdate}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Edit
            </motion.button>
          )}
          {onDelete && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDelete}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              Delete
            </motion.button>
          )}
        </div>
      </div>

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <CommentsSection
            comments={comments}
            onAddComment={handleAddComment}
            onLikeComment={handleLikeComment}
            onDislikeComment={handleDislikeComment}
            onReplyToComment={handleReplyToComment}
            onLikeReply={handleLikeReply}
            onDislikeReply={handleDislikeReply}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PostCard; 