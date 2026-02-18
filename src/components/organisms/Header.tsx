'use client'

import React from 'react'
import { Button } from '../atoms/Button'
import { useAuth } from '@/lib/hooks/useAuth'

export function Header() {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    window.location.href = '/'
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              📚 Smart Bookmarks
            </h1>
            {user && (
              <p className="text-sm text-gray-600 mt-1">
                {user.email}
              </p>
            )}
          </div>
          {user && (
            <Button variant="secondary" onClick={handleSignOut}>
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}