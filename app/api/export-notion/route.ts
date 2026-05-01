import { NextResponse } from 'next/server'

export async function POST() {
  return NextResponse.json({ message: 'Use the CSV download on the host page instead.' }, { status: 410 })
}
