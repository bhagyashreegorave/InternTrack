
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/applications'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [applications, setApplications] = useState([])
  const [editId, setEditId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  // Form data
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    date: ''
  })

  // Fetch applications from MongoDB
  async function fetchApplications() {
    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Failed to fetch applications')
      }

      const data = await response.json()
      setApplications(data)

    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Load applications when page opens
  useEffect(() => {
    fetchApplications().catch(() => {})
  }, [])

  // Search and filter applications
  const filteredApplications = applications.filter(app => {
    const matchesSearch =
      app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      filterStatus === 'All' || app.status === filterStatus

    return matchesSearch && matchesStatus
  })

  // Handle form input changes
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Reset form
  function resetForm() {
    setFormData({
      company: '',
      role: '',
      status: 'Applied',
      date: ''
    })

    setEditId(null)
    setShowForm(false)
  }

  // Add or update application
  async function handleSubmit(e) {
    e.preventDefault()

    if (saving) return

    try {
      setSaving(true)
      setError('')
      setSuccess('')

      const isEditing = Boolean(editId)

      const url = isEditing
        ? `${API_URL}/${editId}`
        : API_URL

      const method = isEditing ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      await fetchApplications()

      setSuccess(
        isEditing
          ? 'Application updated successfully!'
          : 'Application added successfully!'
      )

      resetForm()

    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  // Edit application
  function handleEdit(app) {
    setError('')
    setSuccess('')

    setEditId(app._id)

    setFormData({
      company: app.company,
      role: app.role,
      status: app.status,
      date: new Date(app.date).toISOString().slice(0, 10)
    })

    setShowForm(true)
  }

  // Delete application
  async function handleDelete(id) {
    if (deletingId) return

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) return

    try {
      setDeletingId(id)
      setError('')
      setSuccess('')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete application')
      }

      await fetchApplications()

      if (editId === id) {
        resetForm()
      }

      setSuccess('Application deleted successfully!')

    } catch (error) {
      setError(error.message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="app">

      {/* Navigation */}
      <header className="navbar">
        <h2>InternTrack</h2>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#applications">Applications</a>
        </nav>
      </header>

      <main className="container" id="dashboard">

        {/* Welcome section */}
        <section className="welcome">
          <div>
            <h1>Internship Dashboard</h1>
            <p>Track your internship journey in one place.</p>
          </div>

          <button
            onClick={() => {
              resetForm()
              setError('')
              setSuccess('')
              setShowForm(true)
            }}
          >
            + Add Application
          </button>
        </section>

        {/* Success and Error messages */}
        {error && (
          <p className="message error-message">
            {error}
          </p>
        )}

        {success && (
          <p className="message success-message">
            {success}
          </p>
        )}

        {/* Application form */}
        {showForm && (
          <form
            className="application-form"
            onSubmit={handleSubmit}
          >
            <h2>
              {editId
                ? 'Edit Application'
                : 'Add New Application'}
            </h2>

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="role"
              placeholder="Job Role"
              value={formData.role}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <div className="form-actions">

              <button type="submit" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editId
                    ? 'Update Application'
                    : 'Save Application'}
              </button>

              <button
                type="button"
                className="cancel-btn"
                disabled={saving}
                onClick={resetForm}
              >
                Cancel
              </button>

            </div>
          </form>
        )}

        {/* Dashboard statistics */}
        <section className="stats">

          <div className="stat-card">
            <h3>Total Applications</h3>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Applied</h3>
            <h2>
              {applications.filter(
                app => app.status === 'Applied'
              ).length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Interview</h3>
            <h2>
              {applications.filter(
                app => app.status === 'Interview'
              ).length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Selected</h3>
            <h2>
              {applications.filter(
                app => app.status === 'Selected'
              ).length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <h2>
              {applications.filter(
                app => app.status === 'Rejected'
              ).length}
            </h2>
          </div>

        </section>

        {/* Applications list */}
        <section className="applications" id="applications">

          <h2>Recent Applications</h2>

          {/* Search and filter */}
          <div className="search-filter">

            <input
              type="text"
              placeholder="Search company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>

          {/* Loading state */}
          {loading ? (
            <p>Loading applications...</p>
          ) : applications.length === 0 ? (
            <p className="empty-message">
              No applications yet. Start by adding your first internship!
            </p>
          ) : filteredApplications.length === 0 ? (
            <p className="empty-message">
              No matching applications found.
            </p>
          ) : (

            <div className="application-list">

              {filteredApplications.map(app => (
                <div
                  className="application-item"
                  key={app._id}
                >

                  <div>
                    <h3>{app.company}</h3>
                    <p>{app.role}</p>
                    <small>
                      {new Date(app.date).toLocaleDateString()}
                    </small>
                  </div>

                  <div className="actions">

                    <span className="status">
                      {app.status}
                    </span>

                    <button
                      type="button"
                      className="edit-btn"
                      disabled={deletingId === app._id}
                      onClick={() => handleEdit(app)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      disabled={deletingId === app._id}
                      onClick={() => handleDelete(app._id)}
                    >
                      {deletingId === app._id
                        ? 'Deleting...'
                        : 'Delete'}
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default App
