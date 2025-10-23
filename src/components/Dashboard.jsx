import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, LogOut, FileCode, Briefcase, Save, X } from 'lucide-react'
import SkillForm from './SkillForm'
import ProjectForm from './ProjectForm'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('skills')
  const [skills, setSkills] = useState([])
  const [projects, setProjects] = useState([])
  const [showSkillForm, setShowSkillForm] = useState(false)
  const [showProjectForm, setShowProjectForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [loading, setLoading] = useState(true)

  const { user, logout, token } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    setLoading(true)
    try {
      const endpoint = activeTab === 'skills' ? 'skills' : 'projects'
      const response = await fetch(`http://localhost:5000/api/${endpoint}/all`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        if (activeTab === 'skills') {
          setSkills(data.data)
        } else {
          setProjects(data.data)
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, type) => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return

    try {
      const endpoint = type === 'skill' ? 'skills' : 'projects'
      const response = await fetch(`http://localhost:5000/api/${endpoint}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        fetchData()
      }
    } catch (error) {
      console.error('Error deleting:', error)
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    if (activeTab === 'skills') {
      setShowSkillForm(true)
    } else {
      setShowProjectForm(true)
    }
  }

  const handleFormClose = () => {
    setShowSkillForm(false)
    setShowProjectForm(false)
    setEditingItem(null)
    fetchData()
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-sm text-white/50 mt-1">Welcome back, {user?.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 text-sm bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tabs */}
        <div className="flex gap-3 mb-10">
          <button
            onClick={() => setActiveTab('skills')}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl font-medium transition-all duration-300 ${
              activeTab === 'skills'
                ? 'bg-white text-black shadow-lg shadow-white/20'
                : 'bg-white/5 hover:bg-white/10 text-white/70'
            }`}
          >
            <FileCode className="h-5 w-5" />
            Skills
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl font-medium transition-all duration-300 ${
              activeTab === 'projects'
                ? 'bg-white text-black shadow-lg shadow-white/20'
                : 'bg-white/5 hover:bg-white/10 text-white/70'
            }`}
          >
            <Briefcase className="h-5 w-5" />
            Projects
          </button>
        </div>

        {/* Add Button */}
        <div className="mb-8">
          <button
            onClick={() => {
              setEditingItem(null)
              if (activeTab === 'skills') {
                setShowSkillForm(true)
              } else {
                setShowProjectForm(true)
              }
            }}
            className="flex items-center gap-2 px-8 py-4 bg-white text-black rounded-2xl font-semibold hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02]"
          >
            <Plus className="h-5 w-5" />
            Add New {activeTab === 'skills' ? 'Skill' : 'Project'}
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-solid border-white border-r-transparent"></div>
            <p className="mt-6 text-white/50 text-lg">Loading...</p>
          </div>
        ) : (
          <div className="grid gap-5">
            {activeTab === 'skills' ? (
              skills.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
                  <FileCode className="h-16 w-16 mx-auto mb-6 text-white/30" />
                  <p className="text-white/50 text-lg">No skills added yet. Add your first skill!</p>
                </div>
              ) : (
                skills.map((skill) => (
                  <SkillCard key={skill._id} skill={skill} onEdit={handleEdit} onDelete={handleDelete} />
                ))
              )
            ) : (
              projects.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
                  <Briefcase className="h-16 w-16 mx-auto mb-6 text-white/30" />
                  <p className="text-white/50 text-lg">No projects added yet. Add your first project!</p>
                </div>
              ) : (
                projects.map((project) => (
                  <ProjectCard key={project._id} project={project} onEdit={handleEdit} onDelete={handleDelete} />
                ))
              )
            )}
          </div>
        )}
      </div>

      {/* Forms */}
      {showSkillForm && (
        <SkillForm skill={editingItem} onClose={handleFormClose} token={token} />
      )}
      {showProjectForm && (
        <ProjectForm project={editingItem} onClose={handleFormClose} token={token} />
      )}
    </div>
  )
}

const SkillCard = ({ skill, onEdit, onDelete }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.2 }}
    className="bg-white/5 hover:bg-white/[0.07] border border-white/10 rounded-2xl p-6 transition-all duration-200 group"
  >
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <FileCode className="h-5 w-5 text-white/70 flex-shrink-0" />
          <h3 className="text-lg font-semibold truncate">{skill.displayName}</h3>
          <span className="px-3 py-1 bg-white/10 text-white/70 text-xs rounded-full">
            {skill.category}
          </span>
          {!skill.isActive && (
            <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
              Inactive
            </span>
          )}
        </div>
        <p className="text-sm text-white/50 mb-1">{skill.fileName}</p>
        <p className="text-xs text-white/40">{skill.content?.length || 0} lines of code</p>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => onEdit(skill)}
          className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200"
          title="Edit"
        >
          <Edit2 className="h-4 w-4 text-white/70" />
        </button>
        <button
          onClick={() => onDelete(skill._id, 'skill')}
          className="p-2.5 bg-white/5 hover:bg-red-500/20 rounded-xl transition-all duration-200"
          title="Delete"
        >
          <Trash2 className="h-4 w-4 text-white/70 hover:text-red-400" />
        </button>
      </div>
    </div>
  </motion.div>
)

const ProjectCard = ({ project, onEdit, onDelete }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.2 }}
    className="bg-white/5 hover:bg-white/[0.07] border border-white/10 rounded-2xl p-6 transition-all duration-200"
  >
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <Briefcase className="h-5 w-5 text-white/70 flex-shrink-0" />
          <h3 className="text-lg font-semibold">{project.title}</h3>
          {project.isFeatured && (
            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
              ⭐ Featured
            </span>
          )}
          {!project.isActive && (
            <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
              Inactive
            </span>
          )}
        </div>
        <p className="text-sm text-white/60 mb-3 line-clamp-2">{project.description}</p>
        <p className="text-xs text-white/40 mb-3">{project.type}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {project.technologies?.slice(0, 5).map((tech, index) => (
            <span key={index} className="px-3 py-1 bg-white/10 text-white/70 text-xs rounded-full">
              {tech}
            </span>
          ))}
          {project.technologies?.length > 5 && (
            <span className="px-3 py-1 bg-white/10 text-white/50 text-xs rounded-full">
              +{project.technologies.length - 5} more
            </span>
          )}
        </div>
        {project.liveUrl && (
          <a 
            href={project.liveUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-white/70 hover:text-white transition-colors inline-flex items-center gap-1"
          >
            View Live →
          </a>
        )}
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => onEdit(project)}
          className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200"
          title="Edit"
        >
          <Edit2 className="h-4 w-4 text-white/70" />
        </button>
        <button
          onClick={() => onDelete(project._id, 'project')}
          className="p-2.5 bg-white/5 hover:bg-red-500/20 rounded-xl transition-all duration-200"
          title="Delete"
        >
          <Trash2 className="h-4 w-4 text-white/70 hover:text-red-400" />
        </button>
      </div>
    </div>
  </motion.div>
)

export default Dashboard
