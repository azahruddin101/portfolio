import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Trash2, Save } from 'lucide-react'

const SkillForm = ({ skill, onClose, token }) => {
  const [formData, setFormData] = useState({
    fileName: '',
    category: 'frontend',
    displayName: '',
    fileExtension: '',
    icon: 'FileCode',
    color: 'text-blue-400',
    order: 0,
    isActive: true,
    content: [{ line: 1, content: '', delay: 0 }]
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (skill) {
      setFormData({
        fileName: skill.fileName || '',
        category: skill.category || 'frontend',
        displayName: skill.displayName || '',
        fileExtension: skill.fileExtension || '',
        icon: skill.icon || 'FileCode',
        color: skill.color || 'text-blue-400',
        order: skill.order || 0,
        isActive: skill.isActive !== undefined ? skill.isActive : true,
        content: skill.content || [{ line: 1, content: '', delay: 0 }]
      })
    }
  }, [skill])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleContentChange = (index, field, value) => {
    const newContent = [...formData.content]
    newContent[index] = {
      ...newContent[index],
      [field]: field === 'line' || field === 'delay' ? parseInt(value) || 0 : value
    }
    setFormData({ ...formData, content: newContent })
  }

  const addContentLine = () => {
    const newLine = {
      line: formData.content.length + 1,
      content: '',
      delay: (formData.content.length) * 300
    }
    setFormData({ ...formData, content: [...formData.content, newLine] })
  }

  const removeContentLine = (index) => {
    const newContent = formData.content.filter((_, i) => i !== index)
    setFormData({ ...formData, content: newContent })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const url = skill
        ? `http://localhost:5000/api/skills/${skill._id}`
        : 'http://localhost:5000/api/skills'

      const response = await fetch(url, {
        method: skill ? 'PUT' : 'POST',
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
        setError(data.message || 'Error saving skill')
      }
    } catch (err) {
      setError('Error saving skill')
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
              {skill ? 'Edit Skill' : 'Add New Skill'}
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
              <div>
                <label className="block text-sm font-medium mb-2">File Name *</label>
                <input
                  type="text"
                  name="fileName"
                  value={formData.fileName}
                  onChange={handleChange}
                  required
                  placeholder="React.jsx"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Display Name *</label>
                <input
                  type="text"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  required
                  placeholder="React.js"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                >
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="tools">Tools</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">File Extension *</label>
                <input
                  type="text"
                  name="fileExtension"
                  value={formData.fileExtension}
                  onChange={handleChange}
                  required
                  placeholder=".jsx"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Color Class</label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="text-blue-400"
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

            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium">Code Content</label>
                <button
                  type="button"
                  onClick={addContentLine}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg transition-colors text-sm"
                >
                  <Plus className="h-4 w-4" />
                  Add Line
                </button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {formData.content.map((line, index) => (
                  <div key={index} className="flex gap-3 items-start bg-white/5 p-3 rounded-lg">
                    <input
                      type="number"
                      value={line.line}
                      onChange={(e) => handleContentChange(index, 'line', e.target.value)}
                      placeholder="Line"
                      className="w-16 px-2 py-2 bg-white/5 border border-white/10 rounded text-sm"
                    />
                    <input
                      type="text"
                      value={line.content}
                      onChange={(e) => handleContentChange(index, 'content', e.target.value)}
                      placeholder="Code content"
                      className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded text-sm font-mono"
                    />
                    <input
                      type="number"
                      value={line.delay}
                      onChange={(e) => handleContentChange(index, 'delay', e.target.value)}
                      placeholder="Delay (ms)"
                      className="w-24 px-2 py-2 bg-white/5 border border-white/10 rounded text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeContentLine(index)}
                      className="p-2 hover:bg-red-500/20 rounded transition-colors"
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
                {loading ? 'Saving...' : skill ? 'Update Skill' : 'Create Skill'}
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

export default SkillForm
