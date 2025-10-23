import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Trash2, Save, Upload, Image as ImageIcon } from 'lucide-react'

const ProjectForm = ({ project, onClose, token }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    technologies: [],
    features: [],
    achievements: [],
    image: '',
    liveUrl: '',
    githubUrl: '',
    order: 0,
    isFeatured: false,
    isActive: true
  })
  const [techInput, setTechInput] = useState('')
  const [featureInput, setFeatureInput] = useState('')
  const [achievementInput, setAchievementInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [imagePreview, setImagePreview] = useState('')

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        type: project.type || '',
        technologies: project.technologies || [],
        features: project.features || [],
        achievements: project.achievements || [],
        image: project.image || '',
        liveUrl: project.liveUrl || '',
        githubUrl: project.githubUrl || '',
        order: project.order || 0,
        isFeatured: project.isFeatured || false,
        isActive: project.isActive !== undefined ? project.isActive : true
      })
      setImagePreview(project.image || '')
    }
  }, [project])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check file size (max 2MB for base64)
      if (file.size > 2 * 1024 * 1024) {
        setError('Image size should be less than 2MB')
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result
        setFormData({ ...formData, image: base64String })
        setImagePreview(base64String)
        setError('')
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFormData({ ...formData, image: '' })
    setImagePreview('')
  }

  const addItem = (array, value, setter) => {
    if (value.trim()) {
      setFormData({
        ...formData,
        [array]: [...formData[array], value.trim()]
      })
      setter('')
    }
  }

  const removeItem = (array, index) => {
    setFormData({
      ...formData,
      [array]: formData[array].filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const url = project
        ? `http://localhost:5000/api/projects/${project._id}`
        : 'http://localhost:5000/api/projects'

      const response = await fetch(url, {
        method: project ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        onClose()
      } else {
        setError(data.message || 'Error saving project')
      }
    } catch (err) {
      setError('Error saving project')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl bg-gray-900 border border-white/10 rounded-2xl p-8 my-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold sf-pro-display">
              {project ? 'Edit Project' : 'Add New Project'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Project Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="AI News Portal"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="A comprehensive news portal with AI-powered fact-checking..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Project Type *</label>
                <input
                  type="text"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  placeholder="Full-stack Web Application"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Order</label>
                <input
                  type="number"
                  name="order"
                  value={formData.order}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Project Image</label>
                
                {imagePreview ? (
                  <div className="space-y-3">
                    <div className="relative group">
                      <img 
                        src={imagePreview} 
                        alt="Project preview" 
                        className="w-full h-48 object-cover rounded-lg border border-white/10"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-500 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-white/40">Click the X to remove and upload a new image</p>
                  </div>
                ) : (
                  <label className="block">
                    <div className="w-full px-4 py-8 bg-white/5 border-2 border-dashed border-white/10 rounded-lg hover:border-white/30 transition-colors cursor-pointer">
                      <div className="text-center">
                        <Upload className="h-10 w-10 mx-auto mb-3 text-white/40" />
                        <p className="text-sm text-white/60 mb-1">Click to upload image</p>
                        <p className="text-xs text-white/40">PNG, JPG, WEBP (Max 2MB)</p>
                        <p className="text-xs text-white/30 mt-2">Image will be stored as base64</p>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Live URL</label>
                <input
                  type="url"
                  name="liveUrl"
                  value={formData.liveUrl}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">GitHub URL</label>
                <input
                  type="url"
                  name="githubUrl"
                  value={formData.githubUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/username/repo"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isFeatured"
                  id="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-white/10 bg-white/5"
                />
                <label htmlFor="isFeatured" className="text-sm">Featured Project</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isActive"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-white/10 bg-white/5"
                />
                <label htmlFor="isActive" className="text-sm">Active (visible on portfolio)</label>
              </div>
            </div>

            {/* Technologies */}
            <div>
              <label className="block text-sm font-medium mb-2">Technologies</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('technologies', techInput, setTechInput))}
                  placeholder="React, Node.js, MongoDB..."
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => addItem('technologies', techInput, setTechInput)}
                  className="px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.technologies.map((tech, index) => (
                  <span key={index} className="flex items-center gap-2 px-3 py-1 bg-cyan-500/20 text-cyan-300 text-sm rounded-full">
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeItem('technologies', index)}
                      className="hover:text-cyan-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <label className="block text-sm font-medium mb-2">Features</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('features', featureInput, setFeatureInput))}
                  placeholder="AI-powered fact checking..."
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => addItem('features', featureInput, setFeatureInput)}
                  className="px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-2">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg">
                    <span className="flex-1 text-sm">{feature}</span>
                    <button
                      type="button"
                      onClick={() => removeItem('features', index)}
                      className="p-1 hover:bg-red-500/20 rounded transition-colors"
                    >
                      <Trash2 className="h-4 w-4 text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <label className="block text-sm font-medium mb-2">Achievements</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={achievementInput}
                  onChange={(e) => setAchievementInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('achievements', achievementInput, setAchievementInput))}
                  placeholder="Improved performance by 22%..."
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => addItem('achievements', achievementInput, setAchievementInput)}
                  className="px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-2">
                {formData.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg">
                    <span className="flex-1 text-sm">{achievement}</span>
                    <button
                      type="button"
                      onClick={() => removeItem('achievements', index)}
                      className="p-1 hover:bg-red-500/20 rounded transition-colors"
                    >
                      <Trash2 className="h-4 w-4 text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all disabled:opacity-50"
              >
                <Save className="h-5 w-5" />
                {loading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ProjectForm
