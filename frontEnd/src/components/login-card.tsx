import React from "react"

type Props = {
  children: React.ReactNode
}

export default function LoginCard({ children }: Props) {
  return (
    <div className="flex items-center justify-center w-full py-12 px-4 lg:items-stretch lg:justify-start lg:py-0 lg:px-0">
      <div className="flex justify-center items-center sm:bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 w-full max-w-md lg:max-w-none lg:w-full lg:h-full lg:rounded-tr-[30px] lg:rounded-br-[30px]">
        {children}
      </div>
    </div>
  )
}
