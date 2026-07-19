import type { TeamMember } from '@/types/team'

export async function fetchTeam(): Promise<TeamMember[]> {
  const response = await fetch('/api/team')
  if (!response.ok) throw new Error('Unable to load the leadership team.')
  return response.json() as Promise<TeamMember[]>
}

export async function saveTeamMember(
  member: Partial<TeamMember>,
): Promise<TeamMember> {
  const path = member.id ? `/api/team/${member.id}` : '/api/team'
  const response = await fetch(path, {
    method: member.id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(member),
  })
  if (!response.ok) throw new Error(await response.text())
  return response.json() as Promise<TeamMember>
}

export async function deleteTeamMember(id: number) {
  const response = await fetch(`/api/team/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error(await response.text())
}

export async function uploadTeamPortrait(id: number, file: File) {
  const body = new FormData()
  body.append('memberId', String(id))
  body.append('image', file)
  const response = await fetch('/api/team-images', { method: 'POST', body })
  if (!response.ok) throw new Error(await response.text())
  return response.json() as Promise<{ imageUrl: string; imageKey: string }>
}
