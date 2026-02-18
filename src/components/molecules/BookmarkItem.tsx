'use client'

import React, { useState } from 'react'
import { Card } from '../atoms/Card'
import { Button } from '../atoms/Button'
import { Bookmark } from '@/lib/types/database.types'

interface BookmarkItemProps {
  bookmark: Bookmark
  onDelete: (id: string) => Promise<void>
}

export function BookmarkItem({ bookmark, onDelete }: BookmarkItemProps) {
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return

    setDeleting(true)
    try {
      await onDelete(bookmark.id)
    } catch (error) {
      console.error('Error deleting bookmark:', error)
      setDeleting(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 mb-1 truncate">
            {bookmark.title}
          </h3>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-sm break-all hover:underline"
          >
            {bookmark.url}
          </a>
          <p className="text-xs text-gray-500 mt-2">
            {formatDate(bookmark.created_at)}
          </p>
        </div>
        <Button
          variant="danger"
          onClick={handleDelete}
          disabled={deleting}
          className="flex-shrink-0"
        >
          {deleting ? 'Deleting...' : 'Delete'}
        </Button>
      </div>
    </Card>
  )
}