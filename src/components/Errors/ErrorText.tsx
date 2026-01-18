import { AlertCircle } from 'lucide-react'
import React from 'react'

function ErrorText({ children }) {
  return (
    <p className="text-sm text-destructive flex gap-1 items-center">
      <AlertCircle size={14} />
      {children}
    </p>
  )
}

export default ErrorText