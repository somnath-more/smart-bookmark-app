'use client'

import React from 'react'
import { BookmarkItem } from '../molecules/BookmarkItem'
import { Bookmark } from '@/lib/types/database.types'

interface BookmarkListProps {
  bookmarks: Bookmark[]
  loading: boolean
  onDelete: (id: string) => Promise<void>
}

export function BookmarkList({
  bookmarks,
  loading,
  onDelete,
}: BookmarkListProps) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          No bookmarks yet
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by adding your first bookmark above.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {bookmarks.map((bookmark) => (
        <BookmarkItem
          key={bookmark.id}
          bookmark={bookmark}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}