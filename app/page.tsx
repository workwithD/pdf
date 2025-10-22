import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'
import { auth } from "@clerk/nextjs/server"
import { ArrowRight, LogIn } from 'lucide-react'
import Link from 'next/link'

export default async function Home() {
  const { userId } = await auth()
  const isAuth = !!userId

  return (
    <div className="w-screen min-h-screen bg-gradient-to-r from-indigo-200 via-red-200 to-yellow-100">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center">
            <h1 className="mr-3 text-5xl font-semibold">Chat with your PDF</h1>
            <UserButton afterSignOutUrl="/" />
          </div>

          <p className="max-w-xl mt-1 text-md text-slate-600">
            Discover how millions of students, researchers, and professionals
            use AI to get instant answers and make sense of research.
          </p>

          <div className="w-full mt-4">
            {isAuth ? (
              // TODO: Add file upload component
            ) : (
              <Link href="/auth/sign-in">
                <Button>
                  <LogIn className="w-4 h-4 mr-2" />
                  Login to Get Started!
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}