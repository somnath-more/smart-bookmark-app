'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/hooks/useAuth'
import { useBookmarks } from '@/lib/hooks/useBookmarks'
import { Header } from '@/components/organisms/Header'
import { BookmarkForm } from '@/components/molecules/BookmarkForm'
import { BookmarkList } from '@/components/organisms/BookmarkList'
import { Card } from '@/components/atoms/Card'

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const { bookmarks, loading: bookmarksLoading, addBookmark, deleteBookmark } = useBookmarks(user?.id)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/')
    }
  }, [user, authLoading, router])

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Add New Bookmark
          </h2>
          <BookmarkForm onSubmit={addBookmark} />
        </Card>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            My Bookmarks ({bookmarks.length})
          </h2>
          <BookmarkList
            bookmarks={bookmarks}
            loading={bookmarksLoading}
            onDelete={deleteBookmark}
          />
        </div>
      </main>
    </div>
  )
}