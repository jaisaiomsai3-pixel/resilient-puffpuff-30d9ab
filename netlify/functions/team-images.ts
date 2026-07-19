import { getStore } from '@netlify/blobs'
import type { Config } from '@netlify/functions'
import { getUser } from '@netlify/identity'
import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { teamMembers } from '../../db/schema.js'

const store = getStore({ name: 'leadership-portraits', consistency: 'strong' })

function isAdmin(roles?: string[], role?: string) {
  return role === 'admin' || roles?.includes('admin') === true
}

export default async (request: Request, context: { params: Record<string, string> }) => {
  if (request.method === 'GET') {
    const key = context.params.key
    if (!key) return new Response('Image not found.', { status: 404 })
    const result = await store.getWithMetadata(key, { type: 'arrayBuffer' })
    if (!result) return new Response('Image not found.', { status: 404 })
    return new Response(result.data, {
      headers: {
        'Content-Type': String(result.metadata?.contentType || 'image/jpeg'),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  }

  const user = await getUser()
  if (!user) return new Response('Authentication required.', { status: 401 })
  if (!isAdmin(user.roles, user.role)) {
    return new Response('Administrator access required.', { status: 403 })
  }

  if (request.method !== 'POST') return new Response('Method not allowed.', { status: 405 })
  const formData = await request.formData()
  const image = formData.get('image')
  const memberId = Number(formData.get('memberId'))
  if (!(image instanceof File) || !memberId) {
    return new Response('A valid member and image are required.', { status: 400 })
  }
  if (!image.type.startsWith('image/')) {
    return new Response('Please upload an image file.', { status: 400 })
  }
  if (image.size > 8 * 1024 * 1024) {
    return new Response('Images must be smaller than 8 MB.', { status: 400 })
  }

  const extension = image.name.split('.').pop()?.replace(/[^a-z0-9]/gi, '') || 'jpg'
  const key = `member-${memberId}-${crypto.randomUUID()}.${extension}`
  const [currentMember] = await db
    .select({ imageKey: teamMembers.imageKey })
    .from(teamMembers)
    .where(eq(teamMembers.id, memberId))
  if (!currentMember) return new Response('Team member not found.', { status: 404 })
  await store.set(key, await image.arrayBuffer(), {
    metadata: { contentType: image.type, memberId },
  })
  if (currentMember.imageKey) await store.delete(currentMember.imageKey)
  const imageUrl = `/api/team-images/${encodeURIComponent(key)}`
  await db
    .update(teamMembers)
    .set({ imageKey: key, imageUrl, updatedAt: new Date() })
    .where(eq(teamMembers.id, memberId))

  return Response.json({ imageKey: key, imageUrl })
}

export const config: Config = {
  path: ['/api/team-images', '/api/team-images/:key'],
}
