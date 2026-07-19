import type { CSSProperties } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Instagram, Linkedin, Mail } from 'lucide-react'
import type { TeamMember } from '@/types/team'
import { PortraitPlaceholder } from './PortraitPlaceholder'

export function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const socials = [
    { href: member.instagram, label: 'Instagram', icon: Instagram },
    { href: member.linkedin, label: 'LinkedIn', icon: Linkedin },
    {
      href: member.email ? `mailto:${member.email}` : '',
      label: 'Email',
      icon: Mail,
    },
  ]

  return (
    <article className="team-card" style={{ '--delay': `${index * 90}ms` } as CSSProperties}>
      <Link
        to="/team/$slug"
        params={{ slug: member.slug }}
        className="team-card-link"
        aria-label={`View ${member.name}'s profile`}
      >
        <div className="card-image-wrap">
          {member.imageUrl ? (
            <img src={member.imageUrl} alt={`${member.name}, ${member.role}`} />
          ) : (
            <PortraitPlaceholder name={member.name} compact />
          )}
          <span className="card-number">0{index + 1}</span>
          <span className="view-profile">
            View profile <ArrowUpRight size={14} />
          </span>
        </div>
        <div className="card-copy">
          <p className="member-role">{member.role}</p>
          <h2>{member.name}</h2>
          <p className="member-bio">{member.biography}</p>
        </div>
      </Link>
      <div className="card-footer">
        <span>Connect</span>
        <div className="social-list">
          {socials.map(({ href, label, icon: Icon }) =>
            href ? (
              <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer" aria-label={`${member.name} on ${label}`}>
                <Icon size={16} />
              </a>
            ) : (
              <span key={label} className="social-disabled" aria-label={`${label} link coming soon`}>
                <Icon size={16} />
              </span>
            ),
          )}
        </div>
      </div>
    </article>
  )
}
