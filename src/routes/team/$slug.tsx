import { useEffect, useMemo, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowLeft,
  ArrowUpRight,
  Clapperboard,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'
import { PortraitPlaceholder } from '@/components/PortraitPlaceholder'
import { fetchTeam } from '@/lib/team-api'
import { initialTeamMembers, type TeamMember } from '@/types/team'

export const Route = createFileRoute('/team/$slug')({
  component: TeamProfilePage,
})

function TeamProfilePage() {
  const { slug } = Route.useParams()
  const fallback = useMemo(
    () => initialTeamMembers.find((item) => item.slug === slug),
    [slug],
  )
  const [member, setMember] = useState<TeamMember | undefined>(fallback)

  useEffect(() => {
    fetchTeam()
      .then((members) => setMember(members.find((item) => item.slug === slug) ?? fallback))
      .catch(() => setMember(fallback))
  }, [fallback, slug])

  if (!member) {
    return (
      <main className="profile-shell profile-not-found">
        <h1>Profile not found</h1>
        <Link to="/">Return to leadership</Link>
      </main>
    )
  }

  const links = [
    { href: member.instagram, label: 'Instagram', icon: Instagram },
    { href: member.linkedin, label: 'LinkedIn', icon: Linkedin },
    {
      href: member.email ? `mailto:${member.email}` : '',
      label: 'Email',
      icon: Mail,
    },
  ]

  return (
    <main className="profile-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header profile-header">
        <BrandMark />
        <Link to="/" className="back-link">
          <ArrowLeft size={15} /> Back to leadership
        </Link>
      </header>

      <section className="profile-layout">
        <div className="profile-portrait">
          {member.imageUrl ? (
            <img src={member.imageUrl} alt={`${member.name}, ${member.role}`} />
          ) : (
            <PortraitPlaceholder name={member.name} />
          )}
          <div className="portrait-caption">
            <span>5E / Leadership</span>
            <span>{String(member.displayOrder).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="profile-copy">
          <span className="eyebrow">Leadership profile</span>
          <p className="profile-role">{member.role}</p>
          <h1>{member.name}</h1>
          <div className="gold-rule" />
          <p className="profile-lead">{member.biography}</p>
          <p className="profile-story">{member.longBiography || member.biography}</p>

          <div className="profile-links">
            {links.map(({ href, label, icon: Icon }) =>
              href ? (
                <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer">
                  <Icon size={17} /> {label} <ArrowUpRight size={14} />
                </a>
              ) : null,
            )}
            {member.imdb && (
              <a href={member.imdb} target="_blank" rel="noreferrer">
                IMDb <ArrowUpRight size={14} />
              </a>
            )}
            {member.wikipedia && (
              <a href={member.wikipedia} target="_blank" rel="noreferrer">
                Wikipedia <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <div className="profile-quote">
            <Clapperboard size={22} />
            <p>Every frame, workflow, and line of code serves the story.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
