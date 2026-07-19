import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'
import { TeamCard } from '@/components/TeamCard'
import { fetchTeam } from '@/lib/team-api'
import { initialTeamMembers, type TeamMember } from '@/types/team'

export const Route = createFileRoute('/')({
  component: LeadershipPage,
})

function LeadershipPage() {
  const [members, setMembers] = useState<TeamMember[]>(initialTeamMembers)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    fetchTeam()
      .then((data) => {
        if (data.length) setMembers(data)
      })
      .catch(() => setNotice('Showing the studio’s curated team introduction.'))
  }, [])

  return (
    <main className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <BrandMark />
        <nav aria-label="Primary navigation">
          <a href="#leadership">Leadership</a>
          <Link to="/admin">Admin</Link>
          <span className="nav-rule" />
          <span>Chennai · India</span>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-kicker">
          <Sparkles size={14} />
          The minds behind the motion
        </div>
        <div className="hero-title-wrap">
          <p className="vertical-note">A 5E Creation collective</p>
          <h1 id="hero-title">
            Meet Our
            <span>Leadership Team</span>
          </h1>
          <p className="hero-subtitle">
            The passionate professionals behind <strong>5E Creation.</strong>
          </p>
        </div>
        <div className="hero-footer">
          <p>
            Creative direction meets technical craft. Together, we build stories
            and digital experiences designed to stay with you.
          </p>
          <a href="#leadership" className="scroll-cue">
            Discover the team <ArrowDown size={16} />
          </a>
        </div>
      </section>

      <section className="leadership-section" id="leadership" aria-labelledby="team-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / Our people</span>
            <h2 id="team-heading">Four disciplines. One vision.</h2>
          </div>
          <p>
            Each member brings a distinct perspective to a shared pursuit:
            thoughtful work with cinematic impact.
          </p>
        </div>

        {notice && <p className="data-notice">{notice}</p>}
        <div className="team-grid">
          {members.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </div>

        <div className="team-signoff">
          <span>Direction</span>
          <span>Production</span>
          <span>Technology</span>
          <Link to="/admin">
            Manage team <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <BrandMark />
        <p>© {new Date().getFullYear()} 5E Creation. Crafted with purpose.</p>
      </footer>
    </main>
  )
}
