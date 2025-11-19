import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Save, X, Code, Tag } from 'lucide-react';
import { postsAPI } from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';
import { CreatePostData, Tag as TagType } from '../types';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreatePostData>({
    name: '',
    title: '',
    body: '',
    tags: [],
    code: undefined,
  });
  const [loading, setLoading] = useState(false);
  const [showCodeEditor, setShowCodeEditor] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.body.trim()) {
      newErrors.body = 'Content is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      await postsAPI.createPost(formData);
      toast.success('Post created successfully!');
      navigate('/');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to create post';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags?.some(tag => tag.tagsName === newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), { tagsName: newTag.trim() }]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag.tagsName !== tagToRemove) || []
    }));
  };

  const updateCode = (field: 'sample' | 'language', value: string) => {
    setFormData(prev => ({
      ...prev,
      code: {
        ...prev.code,
        [field]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-white">Create New Post</h1>
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <X size={20} />
              <span>Cancel</span>
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Your Name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(value) => handleInputChange('name', value)}
              error={errors.name}
              required
            />

            <Input
              label="Post Title"
              placeholder="Enter a compelling title"
              value={formData.title}
              onChange={(value) => handleInputChange('title', value)}
              error={errors.title}
              required
            />

            <Input
              label="Content"
              placeholder="Share your thoughts, code, or ideas..."
              value={formData.body}
              onChange={(value) => handleInputChange('body', value)}
              type="textarea"
              error={errors.body}
              required
            />

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 bg-primary-500/20 text-primary-400 text-sm rounded-full"
                  >
                    <Tag size={14} className="mr-1" />
                    {tag.tagsName}
                    <button
                      type="button"
                      onClick={() => removeTag(tag.tagsName || '')}
                      className="ml-2 text-primary-300 hover:text-primary-200"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2">
                <Input
                  placeholder="Add a tag..."
                  value={newTag}
                  onChange={setNewTag}
                  className="flex-1"
                />
                <Button
                  type="button"
                  onClick={addTag}
                  disabled={!newTag.trim()}
                  size="sm"
                >
                  Add
                </Button>
              </div>
            </div>

            {/* Code Editor */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Code (Optional)
                </label>
                <button
                  type="button"
                  onClick={() => setShowCodeEditor(!showCodeEditor)}
                  className="flex items-center text-primary-400 hover:text-primary-300 transition-colors"
                >
                  <Code size={16} className="mr-2" />
                  {showCodeEditor ? 'Hide Code' : 'Add Code'}
                </button>
              </div>
              
              {showCodeEditor && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <Input
                    label="Language"
                    placeholder="e.g., javascript, python, typescript"
                    value={formData.code?.language || ''}
                    onChange={(value) => updateCode('language', value)}
                  />
                  <Input
                    label="Code Sample"
                    placeholder="Paste your code here..."
                    value={formData.code?.sample || ''}
                    onChange={(value) => updateCode('sample', value)}
                    type="textarea"
                  />
                </motion.div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={loading}
                className="flex items-center space-x-2"
              >
                <Save size={20} />
                <span>Create Post</span>
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default CreatePost; 