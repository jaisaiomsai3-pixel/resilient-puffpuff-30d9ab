import { useEffect, useState, type FormEvent } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  ImagePlus,
  LoaderCircle,
  LogOut,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react'
import {
  getUser,
  handleAuthCallback,
  login,
  logout,
  type User,
} from '@netlify/identity'
import { BrandMark } from '@/components/BrandMark'
import { PortraitPlaceholder } from '@/components/PortraitPlaceholder'
import {
  deleteTeamMember,
  fetchTeam,
  saveTeamMember,
  uploadTeamPortrait,
} from '@/lib/team-api'
import type { TeamMember } from '@/types/team'

export const Route = createFileRoute('/admin')({ component: AdminPage })

const emptyMember: Partial<TeamMember> = {
  name: '',
  role: '',
  biography: '',
  longBiography: '',
  imageUrl: '',
  imageKey: '',
  instagram: '',
  linkedin: '',
  email: '',
  imdb: '',
  wikipedia: '',
  displayOrder: 1,
}

function AdminPage() {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  const [members, setMembers] = useState<TeamMember[]>([])
  const [editing, setEditing] = useState<Partial<TeamMember> | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const admin = user?.role === 'admin' || user?.roles?.includes('admin')

  useEffect(() => {
    handleAuthCallback()
      .catch(() => undefined)
      .then(() => getUser())
      .then((currentUser) => setUser(currentUser))
      .finally(() => setReady(true))
  }, [])

  useEffect(() => {
    if (!admin) return
    fetchTeam()
      .then(setMembers)
      .catch((error: Error) => setMessage(error.message))
  }, [admin])

  async function handleLogin(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const currentUser = await login(email, password)
      setUser(currentUser)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to sign in.')
    } finally {
      setBusy(false)
    }
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    if (!editing) return
    setBusy(true)
    setMessage('')
    try {
      const saved = await saveTeamMember(editing)
      setMembers((current) => {
        const exists = current.some((item) => item.id === saved.id)
        const next = exists
          ? current.map((item) => (item.id === saved.id ? saved : item))
          : [...current, saved]
        return next.sort((a, b) => a.displayOrder - b.displayOrder)
      })
      setEditing(saved)
      setMessage(`${saved.name} has been saved.`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to save changes.')
    } finally {
      setBusy(false)
    }
  }

  async function handleImage(file?: File) {
    if (!file || !editing?.id) {
      setMessage('Save the member before uploading a portrait.')
      return
    }
    setBusy(true)
    try {
      const image = await uploadTeamPortrait(editing.id, file)
      const updated = { ...editing, ...image }
      setEditing(updated)
      setMembers((current) =>
        current.map((item) => (item.id === editing.id ? { ...item, ...image } : item)),
      )
      setMessage('Portrait uploaded successfully.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to upload portrait.')
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete(member: TeamMember) {
    if (!window.confirm(`Delete ${member.name} from the leadership team?`)) return
    setBusy(true)
    try {
      await deleteTeamMember(member.id)
      setMembers((current) => current.filter((item) => item.id !== member.id))
      if (editing?.id === member.id) setEditing(null)
      setMessage(`${member.name} has been removed.`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to delete member.')
    } finally {
      setBusy(false)
    }
  }

  if (!ready) {
    return (
      <main className="admin-loading">
        <LoaderCircle className="spin" /> Loading the studio dashboard
      </main>
    )
  }

  if (!user) {
    return (
      <main className="admin-auth-shell">
        <div className="grain" />
        <section className="admin-auth-card">
          <BrandMark />
          <span className="auth-icon"><ShieldCheck /></span>
          <p className="eyebrow">Private studio access</p>
          <h1>Leadership Admin</h1>
          <p>Sign in with an invited Netlify Identity administrator account.</p>
          <form onSubmit={handleLogin}>
            <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
            {message && <p className="form-message is-error">{message}</p>}
            <button type="submit" disabled={busy}>{busy ? <LoaderCircle className="spin" size={17} /> : <ShieldCheck size={17} />} Enter dashboard</button>
          </form>
          <Link to="/"><ArrowLeft size={14} /> Return to website</Link>
        </section>
      </main>
    )
  }

  if (!admin) {
    return (
      <main className="admin-auth-shell">
        <section className="admin-auth-card">
          <span className="auth-icon"><X /></span>
          <h1>Administrator role required</h1>
          <p>Ask the site owner to add the <strong>admin</strong> role to {user.email} in Netlify Identity.</p>
          <button onClick={() => logout().then(() => setUser(null))}>Sign out</button>
        </section>
      </main>
    )
  }

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <BrandMark />
        <div className="admin-nav-label">Studio management</div>
        <button className="admin-nav-active"><ShieldCheck size={17} /> Leadership team</button>
        <div className="admin-user">
          <span>{user.name || 'Administrator'}</span>
          <small>{user.email}</small>
          <button onClick={() => logout().then(() => setUser(null))}><LogOut size={14} /> Sign out</button>
        </div>
      </aside>

      <section className="admin-content">
        <header className="admin-topbar">
          <div>
            <p className="eyebrow">Content control</p>
            <h1>Leadership Team</h1>
            <p>Update the people presented on the 5E Creation website.</p>
          </div>
          <div className="admin-actions">
            <Link to="/"><ArrowLeft size={15} /> View website</Link>
            <button onClick={() => setEditing({ ...emptyMember, displayOrder: members.length + 1 })}><Plus size={16} /> Add member</button>
          </div>
        </header>

        {message && <p className="form-message">{message}</p>}
        <div className="admin-member-grid">
          {members.map((member) => (
            <article className="admin-member-card" key={member.id}>
              <div className="admin-thumb">
                {member.imageUrl ? <img src={member.imageUrl} alt="" /> : <PortraitPlaceholder name={member.name} compact />}
              </div>
              <div><small>{member.role}</small><h2>{member.name}</h2><p>{member.biography}</p></div>
              <div className="member-card-actions">
                <button onClick={() => setEditing(member)}><Pencil size={15} /> Edit</button>
                <button className="danger" onClick={() => handleDelete(member)} aria-label={`Delete ${member.name}`}><Trash2 size={15} /></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {editing && (
        <div className="editor-backdrop" role="presentation">
          <section className="editor-panel" role="dialog" aria-modal="true" aria-labelledby="editor-title">
            <header>
              <div><p className="eyebrow">Profile editor</p><h2 id="editor-title">{editing.id ? `Edit ${editing.name}` : 'Add team member'}</h2></div>
              <button className="icon-button" onClick={() => setEditing(null)} aria-label="Close editor"><X /></button>
            </header>
            <form onSubmit={handleSave}>
              <div className="portrait-upload">
                <div>{editing.imageUrl ? <img src={editing.imageUrl} alt="Profile preview" /> : <PortraitPlaceholder name={editing.name || 'New Member'} compact />}</div>
                <label className={editing.id ? '' : 'is-disabled'}><ImagePlus size={17} /> Upload portrait<input type="file" accept="image/*" onChange={(event) => handleImage(event.target.files?.[0])} disabled={!editing.id || busy} /></label>
                <small>JPG, PNG or WebP · Max 8 MB</small>
              </div>
              <div className="editor-fields">
                <label>Name<input value={editing.name || ''} onChange={(event) => setEditing({ ...editing, name: event.target.value })} required /></label>
                <label>Role<input value={editing.role || ''} onChange={(event) => setEditing({ ...editing, role: event.target.value })} required /></label>
                <label className="field-wide">Short biography<textarea rows={3} value={editing.biography || ''} onChange={(event) => setEditing({ ...editing, biography: event.target.value })} required /></label>
                <label className="field-wide">Detailed biography<textarea rows={5} value={editing.longBiography || ''} onChange={(event) => setEditing({ ...editing, longBiography: event.target.value })} /></label>
                <label>Instagram URL<input type="url" value={editing.instagram || ''} onChange={(event) => setEditing({ ...editing, instagram: event.target.value })} /></label>
                <label>LinkedIn URL<input type="url" value={editing.linkedin || ''} onChange={(event) => setEditing({ ...editing, linkedin: event.target.value })} /></label>
                <label>Email<input type="email" value={editing.email || ''} onChange={(event) => setEditing({ ...editing, email: event.target.value })} /></label>
                <label>Display order<input type="number" min="1" value={editing.displayOrder || 1} onChange={(event) => setEditing({ ...editing, displayOrder: Number(event.target.value) })} /></label>
                <label>IMDb URL<input type="url" value={editing.imdb || ''} onChange={(event) => setEditing({ ...editing, imdb: event.target.value })} /></label>
                <label>Wikipedia URL<input type="url" value={editing.wikipedia || ''} onChange={(event) => setEditing({ ...editing, wikipedia: event.target.value })} /></label>
              </div>
              <footer><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button type="submit" disabled={busy}>{busy ? <LoaderCircle className="spin" size={16} /> : <Save size={16} />} Save profile</button></footer>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}
