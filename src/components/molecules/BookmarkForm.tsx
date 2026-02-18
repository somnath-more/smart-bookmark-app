'use client'

import React, { useState } from 'react'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'

interface BookmarkFormProps {
  onSubmit: (title: string, url: string) => Promise<void>
}

export function BookmarkForm({ onSubmit }: BookmarkFormProps) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({ title: '', url: '' })

  const validateUrl = (url: string) => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset errors
    setErrors({ title: '', url: '' })

    // Validation
    let hasError = false
    if (!title.trim()) {
      setErrors((prev) => ({ ...prev, title: 'Title is required' }))
      hasError = true
    }
    if (!url.trim()) {
      setErrors((prev) => ({ ...prev, url: 'URL is required' }))
      hasError = true
    } else if (!validateUrl(url)) {
      setErrors((prev) => ({ ...prev, url: 'Please enter a valid URL' }))
      hasError = true
    }

    if (hasError) return

    setLoading(true)
    try {
      await onSubmit(title, url)
      setTitle('')
      setUrl('')
    } catch (error) {
      console.error('Error submitting bookmark:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        placeholder="My awesome bookmark"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        disabled={loading}
      />
      <Input
        label="URL"
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        error={errors.url}
        disabled={loading}
      />
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Adding...' : 'Add Bookmark'}
      </Button>
    </form>
  )
}