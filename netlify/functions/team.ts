import { getStore } from '@netlify/blobs'
import type { Config } from '@netlify/functions'
import { getUser } from '@netlify/identity'
import { asc, eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { teamMembers } from '../../db/schema.js'

const requiredFields = ['name', 'role', 'biography'] as const
const portraitStore = getStore({ name: 'leadership-portraits', consistency: 'strong' })

function isAdmin(roles?: string[], role?: string) {
  return role === 'admin' || roles?.includes('admin') === true
}

function cleanSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function valuesFromBody(body: Record<string, unknown>) {
  const name = String(body.name ?? '').trim()
  const values = {
    slug: cleanSlug(String(body.slug || name)),
    name,
    role: String(body.role ?? '').trim(),
    biography: String(body.biography ?? '').trim(),
    longBiography: String(body.longBiography ?? '').trim(),
    imageUrl: String(body.imageUrl ?? '').trim(),
    imageKey: String(body.imageKey ?? '').trim(),
    instagram: String(body.instagram ?? '').trim(),
    linkedin: String(body.linkedin ?? '').trim(),
    email: String(body.email ?? '').trim(),
    imdb: String(body.imdb ?? '').trim(),
    wikipedia: String(body.wikipedia ?? '').trim(),
    displayOrder: Number(body.displayOrder) || 0,
    updatedAt: new Date(),
  }

  const missing = requiredFields.find((field) => !values[field])
  if (missing) throw new Error(`${missing} is required.`)
  return values
}

export default async (request: Request, context: { params: Record<string, string> }) => {
  const id = Number(context.params.id)

  if (request.method === 'GET') {
    if (id) {
      const [member] = await db.select().from(teamMembers).where(eq(teamMembers.id, id))
      return member
        ? Response.json(member)
        : new Response('Team member not found.', { status: 404 })
    }
    const members = await db.select().from(teamMembers).orderBy(asc(teamMembers.displayOrder))
    return Response.json(members)
  }

  const user = await getUser()
  if (!user) return new Response('Authentication required.', { status: 401 })
  if (!isAdmin(user.roles, user.role)) {
    return new Response('Administrator access required.', { status: 403 })
  }

  try {
    if (request.method === 'POST') {
      const body = (await request.json()) as Record<string, unknown>
      const [member] = await db.insert(teamMembers).values(valuesFromBody(body)).returning()
      return Response.json(member, { status: 201 })
    }

    if (request.method === 'PUT' && id) {
      const body = (await request.json()) as Record<string, unknown>
      const [member] = await db
        .update(teamMembers)
        .set(valuesFromBody(body))
        .where(eq(teamMembers.id, id))
        .returning()
      return member
        ? Response.json(member)
        : new Response('Team member not found.', { status: 404 })
    }

    if (request.method === 'DELETE' && id) {
      const [member] = await db.select().from(teamMembers).where(eq(teamMembers.id, id))
      if (member?.imageKey) await portraitStore.delete(member.imageKey)
      await db.delete(teamMembers).where(eq(teamMembers.id, id))
      return new Response(null, { status: 204 })
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save team member.'
    return new Response(message, { status: 400 })
  }

  return new Response('Method not allowed.', { status: 405 })
}

export const config: Config = {
  path: ['/api/team', '/api/team/:id'],
}
