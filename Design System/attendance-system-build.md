# ByteAttend — Full Implementation Plan for AI Agent

## ⚡ READ THIS FIRST

You are an expert Next.js engineer. Your job is to implement this attendance system **exactly as specified** — no improvisation, no added complexity. Build it **MVP-first**: working over pretty, functional over fancy. After each major section, confirm completion before moving to the next.

**Stack (non-negotiable):**
- Framework: **Next.js 14+ (App Router)**
- Auth: **Clerk** (latest)
- Database: **PostgreSQL**
- ORM: **Prisma**
- Styling: **Tailwind CSS**
- Validation: **Zod**
- Language: **TypeScript**

---

## PHASE 1 — Project Bootstrap

### 1.1 Init project
```bash
npx create-next-app@latest byteattend --typescript --tailwind --eslint --app --src-dir=false
cd byteattend
```

### 1.2 Install dependencies
```bash
npm install @clerk/nextjs prisma @prisma/client zod
npm install -D @types/node
npx prisma init
```

### 1.3 Environment variables
Create `.env.local`:
```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Database
DATABASE_URL=
```

---

## PHASE 2 — Folder Structure

Create this exact structure:
```
/app
  /(auth)
    /sign-in/[[...sign-in]]/page.tsx
    /sign-up/[[...sign-up]]/page.tsx
    /onboarding/page.tsx
  /(student)
    /layout.tsx
    /dashboard/page.tsx
    /sessions/page.tsx
    /sessions/[id]/page.tsx
    /attendance/page.tsx
  /(lecturer)
    /layout.tsx
    /dashboard/page.tsx
    /sessions/page.tsx
    /sessions/[id]/page.tsx
    /schedule/page.tsx
  /(hod)
    /layout.tsx
    /dashboard/page.tsx
    /courses/page.tsx
    /lecturers/page.tsx
    /stats/page.tsx
  /(admin)
    /layout.tsx
    /dashboard/page.tsx
  /api
    /onboarding/route.ts
    /invite/hod/route.ts
    /invite/lecturer/route.ts
    /courses/route.ts
    /courses/[id]/assign/route.ts
    /sessions/route.ts
    /sessions/active/route.ts
    /sessions/[id]/checkin/route.ts
    /sessions/[id]/close/route.ts
    /sessions/[id]/records/route.ts
    /stats/course/[id]/route.ts
    /stats/department/[id]/route.ts
    /stats/student/[id]/route.ts
  /middleware.ts
  /layout.tsx

/lib
  /db.ts
  /auth.ts
  /geo.ts
  /validators.ts

/components
  /ui/
  /student/
  /lecturer/
  /hod/
  /shared/

/prisma
  schema.prisma
```

---

## PHASE 3 — Database Schema

Replace `/prisma/schema.prisma` with:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  super_admin
  hod
  lecturer
  student
}

enum SessionStatus {
  open
  closed
}

model User {
  id          String   @id @default(uuid())
  clerkId     String   @unique
  firstName   String
  lastName    String
  otherNames  String?
  email       String   @unique
  phone       String?
  pictureUrl  String?
  role        Role
  createdAt   DateTime @default(now())

  student          Student?
  lecturerCourses  LecturerCourse[]
  hoddedDept       Department?      @relation("HodDepartment")
  createdCourses   Course[]
  classes          Class[]
  attendanceRecords AttendanceRecord[]
}

model Department {
  id       String  @id @default(uuid())
  name     String
  faculty  String
  hodId    String? @unique
  hod      User?   @relation("HodDepartment", fields: [hodId], references: [id])

  students Student[]
  courses  Course[]
}

model Student {
  userId       String     @id
  user         User       @relation(fields: [userId], references: [id])
  matricNo     String     @unique
  faculty      String
  departmentId String
  department   Department @relation(fields: [departmentId], references: [id])
  level        String     // "100" | "200" | "300" | "400" | "500"
}

model Course {
  id           String     @id @default(uuid())
  title        String
  code         String     @unique
  departmentId String
  department   Department @relation(fields: [departmentId], references: [id])
  level        String?    // null = all levels in dept; "300" = 300L only
  createdById  String
  createdBy    User       @relation(fields: [createdById], references: [id])
  createdAt    DateTime   @default(now())

  lecturerCourses LecturerCourse[]
  classes         Class[]
}

model LecturerCourse {
  lecturerId String
  courseId   String
  lecturer   User   @relation(fields: [lecturerId], references: [id])
  course     Course @relation(fields: [courseId], references: [id])

  @@id([lecturerId, courseId])
}

model Class {
  id          String   @id @default(uuid())
  courseId    String
  course      Course   @relation(fields: [courseId], references: [id])
  lecturerId  String
  lecturer    User     @relation(fields: [lecturerId], references: [id])
  title       String
  scheduledAt DateTime
  location    String

  sessions AttendanceSession[]
}

model AttendanceSession {
  id           String        @id @default(uuid())
  classId      String
  class        Class         @relation(fields: [classId], references: [id])
  openedAt     DateTime      @default(now())
  closedAt     DateTime?
  status       SessionStatus @default(open)
  venueLat     Float
  venueLng     Float
  radiusMeters Int           @default(100)

  records AttendanceRecord[]
}

model AttendanceRecord {
  id          String            @id @default(uuid())
  sessionId   String
  session     AttendanceSession @relation(fields: [sessionId], references: [id])
  studentId   String
  student     User              @relation(fields: [studentId], references: [id])
  checkedInAt DateTime          @default(now())
  studentLat  Float
  studentLng  Float

  @@unique([sessionId, studentId])
}
```

Run:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

---

## PHASE 4 — Core Library Files

### `/lib/db.ts`
```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

export const db =
  globalForPrisma.prisma ||
  new PrismaClient({ log: ['query'] })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
```

### `/lib/geo.ts`
```typescript
export function haversineDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 6371000
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}
```

### `/lib/auth.ts`
```typescript
import { auth, currentUser } from '@clerk/nextjs/server'
import { db } from './db'

export async function getAppUser() {
  const { userId } = auth()
  if (!userId) return null
  return db.user.findUnique({ where: { clerkId: userId } })
}

export async function requireRole(role: string) {
  const user = await getAppUser()
  if (!user || user.role !== role) {
    throw new Error('Unauthorized')
  }
  return user
}
```

### `/lib/validators.ts`
```typescript
import { z } from 'zod'

export const onboardingSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  otherNames: z.string().optional(),
  phone: z.string().optional(),
  matricNo: z.string().min(1),
  faculty: z.string().min(1),
  departmentId: z.string().uuid(),
  level: z.enum(['100', '200', '300', '400', '500']),
})

export const openSessionSchema = z.object({
  classId: z.string().uuid(),
  venueLat: z.number(),
  venueLng: z.number(),
  radiusMeters: z.number().min(10).max(1000).default(100),
})

export const checkInSchema = z.object({
  studentLat: z.number(),
  studentLng: z.number(),
})

export const createCourseSchema = z.object({
  title: z.string().min(1),
  code: z.string().min(1),
  level: z.string().optional(),
})

export const createClassSchema = z.object({
  courseId: z.string().uuid(),
  title: z.string().min(1),
  scheduledAt: z.string().datetime(),
  location: z.string().min(1),
})
```

---

## PHASE 5 — Middleware (Clerk + Role Routing)

### `/middleware.ts`
```typescript
import { authMiddleware } from '@clerk/nextjs'

export default authMiddleware({
  publicRoutes: ['/sign-in(.*)', '/sign-up(.*)'],
})

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}
```

---

## PHASE 6 — API Route Handlers

### `/app/api/onboarding/route.ts`
```typescript
import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { onboardingSchema } from '@/lib/validators'

export async function POST(req: Request) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parsed = onboardingSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const { firstName, lastName, otherNames, phone, matricNo, faculty, departmentId, level } = parsed.data

  const user = await db.user.create({
    data: {
      clerkId: userId,
      firstName, lastName, otherNames, phone,
      email: body.email,
      role: 'student',
      student: {
        create: { matricNo, faculty, departmentId, level }
      }
    }
  })

  return NextResponse.json({ user })
}
```

### `/app/api/sessions/route.ts` — Open a session
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'
import { openSessionSchema } from '@/lib/validators'

export async function POST(req: Request) {
  const user = await getAppUser()
  if (!user || user.role !== 'lecturer') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parsed = openSessionSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const session = await db.attendanceSession.create({
    data: {
      classId: parsed.data.classId,
      venueLat: parsed.data.venueLat,
      venueLng: parsed.data.venueLng,
      radiusMeters: parsed.data.radiusMeters,
      status: 'open',
    }
  })

  return NextResponse.json({ session })
}
```

### `/app/api/sessions/[id]/close/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await getAppUser()
  if (!user || user.role !== 'lecturer') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const session = await db.attendanceSession.update({
    where: { id: params.id },
    data: { status: 'closed', closedAt: new Date() }
  })

  return NextResponse.json({ session })
}
```

### `/app/api/sessions/[id]/checkin/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'
import { haversineDistance } from '@/lib/geo'
import { checkInSchema } from '@/lib/validators'

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const user = await getAppUser()
  if (!user || user.role !== 'student') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parsed = checkInSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Invalid coordinates' }, { status: 400 })

  const session = await db.attendanceSession.findUnique({ where: { id: params.id } })
  if (!session || session.status !== 'open') return NextResponse.json({ error: 'Session is not open' }, { status: 400 })

  const distance = haversineDistance(
    session.venueLat, session.venueLng,
    parsed.data.studentLat, parsed.data.studentLng
  )

  if (distance > session.radiusMeters) {
    return NextResponse.json({ error: `You are ${Math.round(distance)}m away from the venue. Must be within ${session.radiusMeters}m.` }, { status: 403 })
  }

  try {
    const record = await db.attendanceRecord.create({
      data: {
        sessionId: params.id,
        studentId: user.id,
        studentLat: parsed.data.studentLat,
        studentLng: parsed.data.studentLng,
      }
    })
    return NextResponse.json({ record })
  } catch (e: any) {
    if (e.code === 'P2002') return NextResponse.json({ error: 'Already checked in' }, { status: 409 })
    throw e
  }
}
```

### `/app/api/sessions/active/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'

export async function GET() {
  const user = await getAppUser()
  if (!user || user.role !== 'student') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const student = await db.student.findUnique({ where: { userId: user.id } })
  if (!student) return NextResponse.json({ error: 'Student profile not found' }, { status: 404 })

  const sessions = await db.attendanceSession.findMany({
    where: {
      status: 'open',
      class: {
        course: {
          departmentId: student.departmentId,
          OR: [{ level: null }, { level: student.level }]
        }
      }
    },
    include: {
      class: { include: { course: true, lecturer: true } }
    }
  })

  return NextResponse.json({ sessions })
}
```

### `/app/api/sessions/[id]/records/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await getAppUser()
  if (!user || (user.role !== 'lecturer' && user.role !== 'hod')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const records = await db.attendanceRecord.findMany({
    where: { sessionId: params.id },
    include: { student: { include: { student: true } } }
  })

  return NextResponse.json({ records })
}
```

### `/app/api/courses/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'
import { createCourseSchema } from '@/lib/validators'

export async function POST(req: Request) {
  const user = await getAppUser()
  if (!user || user.role !== 'hod') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const hod = await db.department.findFirst({ where: { hodId: user.id } })
  if (!hod) return NextResponse.json({ error: 'No department found for HOD' }, { status: 404 })

  const body = await req.json()
  const parsed = createCourseSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const course = await db.course.create({
    data: {
      ...parsed.data,
      departmentId: hod.id,
      createdById: user.id,
    }
  })

  return NextResponse.json({ course })
}

export async function GET() {
  const user = await getAppUser()
  if (!user || user.role !== 'hod') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const dept = await db.department.findFirst({ where: { hodId: user.id } })
  const courses = await db.course.findMany({ where: { departmentId: dept?.id } })
  return NextResponse.json({ courses })
}
```

### `/app/api/courses/[id]/assign/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await getAppUser()
  if (!user || user.role !== 'hod') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { lecturerId } = await req.json()

  const assignment = await db.lecturerCourse.upsert({
    where: { lecturerId_courseId: { lecturerId, courseId: params.id } },
    update: {},
    create: { lecturerId, courseId: params.id }
  })

  return NextResponse.json({ assignment })
}
```

### `/app/api/stats/course/[id]/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await getAppUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const totalSessions = await db.attendanceSession.count({
    where: { status: 'closed', class: { courseId: params.id } }
  })

  const records = await db.attendanceRecord.groupBy({
    by: ['studentId'],
    where: { session: { status: 'closed', class: { courseId: params.id } } },
    _count: { sessionId: true }
  })

  return NextResponse.json({ totalSessions, perStudent: records })
}
```

### `/app/api/stats/student/[id]/route.ts`
```typescript
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAppUser } from '@/lib/auth'

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await getAppUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const student = await db.student.findUnique({ where: { userId: params.id } })
  if (!student) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const courses = await db.course.findMany({
    where: {
      departmentId: student.departmentId,
      OR: [{ level: null }, { level: student.level }]
    },
    include: { classes: { include: { sessions: true } } }
  })

  const stats = await Promise.all(courses.map(async (course) => {
    const sessionIds = course.classes.flatMap(c => c.sessions.filter(s => s.status === 'closed').map(s => s.id))
    const attended = await db.attendanceRecord.count({
      where: { studentId: params.id, sessionId: { in: sessionIds } }
    })
    return {
      courseId: course.id,
      courseCode: course.code,
      courseTitle: course.title,
      totalSessions: sessionIds.length,
      attended,
      percentage: sessionIds.length ? Math.round((attended / sessionIds.length) * 100) : 0
    }
  }))

  return NextResponse.json({ stats })
}
```

---

## PHASE 7 — Auth Pages (Clerk)

### `/app/(auth)/sign-in/[[...sign-in]]/page.tsx`
```typescript
import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignIn />
    </div>
  )
}
```

### `/app/(auth)/sign-up/[[...sign-up]]/page.tsx`
```typescript
import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignUp />
    </div>
  )
}
```

### `/app/(auth)/onboarding/page.tsx`
> UI agent will style this. Functional requirements:
- Form fields: firstName, lastName, otherNames, phone, matricNo, faculty, departmentId (dropdown fetched from DB), level (dropdown: 100–500)
- On submit: POST `/api/onboarding` with form data + Clerk email
- On success: redirect to `/dashboard` (middleware will route by role)

---

## PHASE 8 — Role-Based Dashboard Routing

After onboarding, the app reads the user's role from the DB and redirects:
- `student` → `/(student)/dashboard`
- `lecturer` → `/(lecturer)/dashboard`
- `hod` → `/(hod)/dashboard`
- `super_admin` → `/(admin)/dashboard`

Add a root redirect at `/app/page.tsx`:
```typescript
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getAppUser } from '@/lib/auth'

export default async function RootPage() {
  const { userId } = auth()
  if (!userId) redirect('/sign-in')

  const user = await getAppUser()
  if (!user) redirect('/onboarding')

  const routes: Record<string, string> = {
    student: '/dashboard',
    lecturer: '/dashboard',
    hod: '/hod/dashboard',
    super_admin: '/admin/dashboard',
  }

  redirect(routes[user.role] ?? '/onboarding')
}
```

---

## PHASE 9 — Page Shells (UI Agent Will Fill These)

Each page below needs a working shell. The UI agent will receive a separate UI prompt to style and complete each one. For now, build functional scaffolds:

### Student Pages
- `/dashboard` — greeting + attendance summary cards per course (fetch `/api/stats/student/[me]`)
- `/sessions` — list of active sessions (fetch `/api/sessions/active`), each with Check In button
- `/sessions/[id]` — session detail + geolocation check-in button (calls browser `navigator.geolocation.getCurrentPosition`, then POSTs to `/api/sessions/[id]/checkin`)
- `/attendance` — full attendance history table per course

### Lecturer Pages
- `/dashboard` — list of assigned courses
- `/sessions` — list of all their sessions (open + closed)
- `/sessions/[id]` — live attendance list (poll `/api/sessions/[id]/records` every 10s) + Close Session button
- `/schedule` — form to create a class (POST to `/api/classes`)

### HOD Pages
- `/hod/dashboard` — department stats overview
- `/hod/courses` — course list + Add Course form + Assign Lecturer button
- `/hod/lecturers` — lecturer list + Invite Lecturer button (Clerk invitation)
- `/hod/stats` — per-course and per-student attendance breakdown

### Admin Pages
- `/admin/dashboard` — HOD list + Invite HOD button

---

## PHASE 10 — Check-In Client Component

This component is critical. Build it exactly:

```typescript
// components/student/CheckInButton.tsx
'use client'

import { useState } from 'react'

export default function CheckInButton({ sessionId }: { sessionId: string }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleCheckIn = () => {
    if (!navigator.geolocation) {
      setStatus('error')
      setMessage('Your browser does not support location. Attendance cannot be recorded.')
      return
    }

    setStatus('loading')
    setMessage('Getting your location...')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        const res = await fetch(`/api/sessions/${sessionId}/checkin`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentLat: latitude, studentLng: longitude }),
        })
        const data = await res.json()
        if (res.ok) {
          setStatus('success')
          setMessage('✅ Attendance recorded successfully!')
        } else {
          setStatus('error')
          setMessage(data.error || 'Check-in failed. Try again.')
        }
      },
      (err) => {
        setStatus('error')
        setMessage('Location access denied. Attendance cannot be recorded without location.')
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  return (
    <div>
      <button
        onClick={handleCheckIn}
        disabled={status === 'loading' || status === 'success'}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg disabled:opacity-50"
      >
        {status === 'loading' ? 'Checking in...' : 'Check In'}
      </button>
      {message && (
        <p className={`mt-2 text-sm ${status === 'error' ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}
    </div>
  )
}
```

---

## PHASE 11 — Open Session Client Component (Lecturer)

```typescript
// components/lecturer/OpenSessionButton.tsx
'use client'

import { useState } from 'react'

export default function OpenSessionButton({ classId }: { classId: string }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'open'>('idle')
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [radius, setRadius] = useState(100)

  const handleOpen = () => {
    setStatus('loading')
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const res = await fetch('/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            classId,
            venueLat: pos.coords.latitude,
            venueLng: pos.coords.longitude,
            radiusMeters: radius,
          }),
        })
        const data = await res.json()
        setSessionId(data.session.id)
        setStatus('open')
      },
      () => alert('Location required to open a session.')
    )
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium">
        Geofence Radius (meters):
        <input
          type="number"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          className="ml-2 border rounded px-2 py-1 w-24"
          min={10}
          max={1000}
        />
      </label>
      <button
        onClick={handleOpen}
        disabled={status !== 'idle'}
        className="px-6 py-3 bg-green-600 text-white rounded-lg disabled:opacity-50"
      >
        {status === 'loading' ? 'Opening...' : status === 'open' ? '✅ Session Open' : 'Start Attendance Session'}
      </button>
      {sessionId && (
        <p className="text-sm text-gray-500">Session ID: {sessionId}</p>
      )}
    </div>
  )
}
```

---

## PHASE 12 — Invite Flow (Clerk)

For HOD inviting a lecturer, use Clerk's backend invitation API:

```typescript
// /app/api/invite/lecturer/route.ts
import { NextResponse } from 'next/server'
import { clerkClient } from '@clerk/nextjs/server'
import { getAppUser } from '@/lib/auth'

export async function POST(req: Request) {
  const user = await getAppUser()
  if (!user || user.role !== 'hod') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { email } = await req.json()

  await clerkClient.invitations.createInvitation({
    emailAddress: email,
    redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/sign-up`,
    publicMetadata: { role: 'lecturer', invitedBy: user.id },
  })

  return NextResponse.json({ success: true })
}
```

> Note: After the invited user signs up via Clerk, use a Clerk webhook (`user.created`) to sync their role to your DB. Set up a webhook endpoint at `/api/webhooks/clerk/route.ts` that reads `publicMetadata.role` and creates the user record accordingly.

---

## PHASE 13 — Clerk Webhook Sync

```typescript
// /app/api/webhooks/clerk/route.ts
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { Webhook } from 'svix'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET
  if (!WEBHOOK_SECRET) throw new Error('Missing CLERK_WEBHOOK_SECRET')

  const headerPayload = headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  const payload = await req.json()
  const body = JSON.stringify(payload)

  const wh = new Webhook(WEBHOOK_SECRET)
  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id!,
      'svix-timestamp': svix_timestamp!,
      'svix-signature': svix_signature!,
    }) as WebhookEvent
  } catch {
    return new Response('Invalid signature', { status: 400 })
  }

  if (evt.type === 'user.created') {
    const { id, email_addresses, public_metadata } = evt.data
    const email = email_addresses[0]?.email_address
    const role = (public_metadata?.role as string) || 'student'

    await db.user.create({
      data: {
        clerkId: id,
        email,
        firstName: evt.data.first_name ?? '',
        lastName: evt.data.last_name ?? '',
        role: role as any,
      }
    })
  }

  return new Response('OK', { status: 200 })
}
```

Add to `.env.local`:
```env
CLERK_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Install svix: `npm install svix`

---

## BUILD ORDER SUMMARY

Execute in this exact order:
1. ✅ Bootstrap + install deps
2. ✅ Create folder structure
3. ✅ Prisma schema → migrate → generate
4. ✅ `/lib/db.ts`, `/lib/geo.ts`, `/lib/auth.ts`, `/lib/validators.ts`
5. ✅ Middleware
6. ✅ All API route handlers
7. ✅ Clerk auth pages
8. ✅ Root redirect page
9. ✅ `CheckInButton` component
10. ✅ `OpenSessionButton` component
11. ✅ Invite routes + Clerk webhook
12. ⬜ Page shells (UI agent fills these from UI prompt)

---

## ASSUMPTIONS BAKED IN

| # | Assumption |
|---|---|
| A1 | One institution per deployment |
| A2 | Geofence default = 100m, lecturer can override per session |
| A3 | Course visibility = department + level match |
| A4 | GPS denied = hard block, attendance not recorded |
| A5 | Lecturer real-time view = poll every 10s |
| A6 | No email verification required for student self-signup |
| A7 | Attendance % = closed sessions attended / total closed sessions |
| A8 | HOD is invited by Super Admin; Lecturer is invited by HOD |

