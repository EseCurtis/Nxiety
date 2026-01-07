import { ReactNode } from 'react'

interface MobileContainerProps {
  children: ReactNode
}

export function MobileContainer({ children }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-[420px] bg-white min-h-screen">
        {children}
      </div>
    </div>
  )
}

