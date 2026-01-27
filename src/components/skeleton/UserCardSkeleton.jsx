import React from 'react'

const UserCardSkeleton = () => {
    return (
        <div className="rounded-xl bg-gray-900 p-4 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-pulse">

            {/* Left content */}
            <div className="space-y-2 w-full">
                {/* Email */}
                <div className="h-4 w-3/5 bg-white/10 rounded" />

                {/* Created At */}
                <div className="h-3 w-2/5 bg-white/10 rounded" />

                {/* Updated At */}
                <div className="h-3 w-2/5 bg-white/10 rounded" />

                {/* Signup Method */}
                <div className="h-3 w-1/2 bg-white/10 rounded" />

                {/* Profile Created */}
                <div className="h-3 w-1/3 bg-white/10 rounded" />
            </div>

            {/* Right buttons */}
            <div className="flex flex-col gap-2 w-full md:w-auto">
                <div className="h-8 w-28 bg-white/10 rounded" />
                <div className="h-8 w-28 bg-white/10 rounded" />
            </div>
        </div>

    )
}

export default UserCardSkeleton