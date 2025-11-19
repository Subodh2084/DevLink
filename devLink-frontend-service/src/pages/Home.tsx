import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, TrendingUp, Clock, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Post } from '../types';
import { postsAPI } from '../services/api';
import { mockPosts } from '../data/mockData';
import PostCard from '../components/posts/PostCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [useMockData, setUseMockData] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      if (useMockData) {
        setPosts(mockPosts);
        setFilteredPosts(mockPosts);
      } else {
        fetchPosts();
      }
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [useMockData]);

  useEffect(() => {
    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.body.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags?.some(tag => 
        tag.tagsName?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
    setFilteredPosts(filtered);
  }, [posts, searchTerm]);

  const fetchPosts = async () => {
    try {
      const fetchedPosts = await postsAPI.getAllPosts();
      setPosts(fetchedPosts);
      setFilteredPosts(fetchedPosts);
    } catch (error) {
      toast.error('Failed to fetch posts');
      // Fallback to mock data if API fails
      setPosts(mockPosts);
      setFilteredPosts(mockPosts);
    }
  };

  const handleDeletePost = (deletedPostId: string) => {
    setPosts(prev => prev.filter(post => post._id !== deletedPostId));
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
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-400 text-lg">Loading DevLink...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">DevLink Feed</h1>
              <p className="text-gray-400">Connect, share, and learn with developers worldwide</p>
            </div>
            <Button
              onClick={() => navigate('/create')}
              className="flex items-center space-x-2"
            >
              <Plus size={20} />
              <span>Create Post</span>
            </Button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
          >
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <p className="text-white font-semibold">{posts.length}</p>
                <p className="text-gray-400 text-sm">Total Posts</p>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <p className="text-white font-semibold">{new Set(posts.map(p => p.name)).size}</p>
                <p className="text-gray-400 text-sm">Active Users</p>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <p className="text-white font-semibold">{posts.reduce((sum, post) => sum + post.likes, 0)}</p>
                <p className="text-gray-400 text-sm">Total Likes</p>
              </div>
            </div>
          </motion.div>

          {/* Search and Filter */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search posts, tags, or authors..."
              value={searchTerm}
              onChange={setSearchTerm}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Posts Grid */}
        <AnimatePresence mode="wait">
          {filteredPosts.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Search className="w-12 h-12 text-gray-400" />
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {searchTerm ? 'No posts found' : 'No posts yet'}
              </h3>
              <p className="text-gray-400 mb-6">
                {searchTerm 
                  ? 'Try adjusting your search terms'
                  : 'Be the first to share something amazing!'
                }
              </p>
              {!searchTerm && (
                <Button onClick={() => navigate('/create')}>
                  Create Your First Post
                </Button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="posts"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post._id}
                  variants={itemVariants}
                  layout
                >
                  <PostCard
                    post={post}
                    onDelete={() => handleDeletePost(post._id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mock Data Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => setUseMockData(!useMockData)}
            className="text-gray-400 hover:text-white"
          >
            {useMockData ? 'Switch to Real API' : 'Use Mock Data'}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Home; 