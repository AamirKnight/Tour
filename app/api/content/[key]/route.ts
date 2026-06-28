import { prisma } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import * as jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'changeme'

function verifyToken(req: NextRequest): boolean {
  try {
    const token = req.cookies.get('admin_token')?.value
    if (!token) return false
    jwt.verify(token, JWT_SECRET)
    return true
  } catch {
    return false
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params

  try {
    const row = await prisma.siteContent.findUnique({
      where: { sectionKey: key },
    })
    return NextResponse.json({ content: row?.content ?? {} })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { key } = await params

  try {
    const body = await req.json()
    // Only accept the content field — strip everything else
    const content = body.content ?? {}

    const row = await prisma.siteContent.upsert({
      where: { sectionKey: key },
      update: { content },
      create: { sectionKey: key, content },
    })

    return NextResponse.json({ success: true, content: row.content })
  } catch {
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 })
  }
}