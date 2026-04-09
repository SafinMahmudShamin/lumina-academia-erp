"use client";

import React from 'react';

export default function Skeleton({ className }) {
  return (
    <div 
      className={`bg-slate-200 dark:bg-slate-800 animate-pulse rounded-md ${className}`}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 md:p-6 shadow-sm border border-[#E2E8F0]/50 dark:border-slate-800 space-y-4">
      <div className="flex items-start justify-between">
        <Skeleton className="w-12 h-12 rounded-xl" />
        <Skeleton className="w-16 h-5 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="w-32 h-4" />
        <Skeleton className="w-24 h-8" />
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <tr className="border-b border-[#E2E8F0] dark:border-slate-800">
      <td className="px-6 py-4"><Skeleton className="w-24 h-4" /></td>
      <td className="px-6 py-4"><Skeleton className="w-40 h-4" /></td>
      <td className="px-6 py-4 hidden lg:table-cell"><Skeleton className="w-32 h-4" /></td>
      <td className="px-6 py-4 hidden xl:table-cell">
        <div className="space-y-2">
          <Skeleton className="w-36 h-3" />
          <Skeleton className="w-28 h-3" />
        </div>
      </td>
      <td className="px-6 py-4 hidden md:table-cell"><Skeleton className="w-20 h-6 rounded-full" /></td>
      <td className="px-6 py-4"><Skeleton className="w-24 h-8 rounded-full" /></td>
      <td className="px-6 py-4"><Skeleton className="w-16 h-8 rounded-lg" /></td>
    </tr>
  );
}
