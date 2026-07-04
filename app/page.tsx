"use client"

import React, { useState } from 'react'
import {
  voters,
  statCards,
  sentimentColors,
  partyColors,
  regions,
  sentiments,
  Voter,
} from '@/lib/data'

export default function Home() {
  const [regionFilter, setRegionFilter] = useState('All')
  const [sentimentFilter, setSentimentFilter] = useState('All')
  const [sortField, setSortField] = useState<keyof Voter | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [expandedRow, setExpandedRow] = useState<string | null>(null)

  let filteredVoters = voters.filter((v) => {
    if (regionFilter !== 'All' && v.region !== regionFilter) return false
    if (sentimentFilter !== 'All' && v.sentiment !== sentimentFilter) return false
    return true
  })

  if (sortField) {
    filteredVoters = [...filteredVoters].sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDir === 'asc' ? aVal - bVal : bVal - aVal
      }
      return 0
    })
  }

  const handleSort = (field: keyof Voter) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const SortIcon = ({ field }: { field: keyof Voter }) => {
    if (sortField !== field) return <span className="ml-1 text-slate-500">↕</span>
    return <span className="ml-1 text-white">{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              🇺🇸 America at 250 — Swing Voter Tracker
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              ‘Cautiously optimistic’: Swing voters describe their view of America at 250
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
              Live
            </span>
            <span>Last updated: July 4, 2026</span>
          </div>
        </div>
        <p className="text-slate-500 text-xs mt-2">
          Source:{' '}
          <a
            href="https://www.npr.org/2026/07/04/nx-s1-5877727/swing-voters-america-250-midterms"
            className="underline hover:text-slate-300"
            target="_blank"
          >
            NPR — Swing Shift Project
          </a>
        </p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-slate-800 rounded-lg p-5 border border-slate-700 hover:border-slate-500 transition-colors group relative"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                {card.label}
              </span>
              {card.trend === 'up' && (
                <span className="text-emerald-400 text-lg">↑</span>
              )}
              {card.trend === 'down' && (
                <span className="text-red-400 text-lg">↓</span>
              )}
            </div>
            <div className="text-3xl font-bold text-white">{card.value}</div>
            {/* Tooltip on hover */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-slate-700 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {card.trend === 'up'
                ? 'Trending up from last quarter'
                : card.trend === 'down'
                ? 'Trending down from last quarter'
                : 'Stable compared to last quarter'}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-xs uppercase tracking-wider text-slate-400">Region:</label>
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500"
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs uppercase tracking-wider text-slate-400">Sentiment:</label>
          <select
            value={sentimentFilter}
            onChange={(e) => setSentimentFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500"
          >
            {sentiments.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="text-xs text-slate-500 self-center ml-auto">
          Showing {filteredVoters.length} of {voters.length} voters
        </div>
      </div>

      {/* Sortable Table */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-850">
              <th
                className="text-left p-3 cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => handleSort('name')}
              >
                Name <SortIcon field="name" />
              </th>
              <th
                className="text-left p-3 cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => handleSort('age')}
              >
                Age <SortIcon field="age" />
              </th>
              <th
                className="text-left p-3 cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => handleSort('state')}
              >
                State <SortIcon field="state" />
              </th>
              <th
                className="text-left p-3 cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => handleSort('party')}
              >
                Party <SortIcon field="party" />
              </th>
              <th
                className="text-left p-3 cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => handleSort('sentiment')}
              >
                Sentiment <SortIcon field="sentiment" />
              </th>
              <th className="text-left p-3">Quote</th>
            </tr>
          </thead>
          <tbody>
            {filteredVoters.map((v) => (
              <React.Fragment key={v.id}>
                <tr
                  className="border-b border-slate-700 hover:bg-slate-700 cursor-pointer"
                  onClick={() => setExpandedRow(expandedRow === v.id ? null : v.id)}
                >
                  <td className="p-3 font-medium">{v.name}</td>
                  <td className="p-3">{v.age}</td>
                  <td className="p-3">{v.state}</td>
                  <td className={`p-3 ${partyColors[v.party] || 'text-slate-300'}`}>
                    {v.party}
                  </td>
                  <td className={`p-3 ${sentimentColors[v.sentiment] || 'text-slate-300'}`}>
                    {v.sentiment}
                  </td>
                  <td className="p-3 text-slate-400 italic max-w-xs truncate">
                    &ldquo;{v.quote}&rdquo;
                  </td>
                </tr>
                {expandedRow === v.id && (
                  <tr className="bg-slate-750">
                    <td colSpan={6} className="p-4 text-sm text-slate-300">
                      <div className="flex gap-6">
                        <div>
                          <span className="text-xs uppercase text-slate-500">Region</span>
                          <p className="text-white">{v.region}</p>
                        </div>
                        <div>
                          <span className="text-xs uppercase text-slate-500">Full Quote</span>
                          <p className="text-white italic">&ldquo;{v.quote}&rdquo;</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
            {filteredVoters.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-slate-500">
                  No voters match the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Small Chart / Breakdown Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
          <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-3">
            Sentiment Breakdown
          </h3>
          <div className="space-y-2">
            {sentiments.filter((s) => s !== 'All').map((s) => {
              const count = voters.filter((v) => v.sentiment === s).length
              const pct = Math.round((count / voters.length) * 100)
              return (
                <div key={s} className="flex items-center gap-2">
                  <span className="text-xs w-28 text-slate-300 capitalize">{s}</span>
                  <div className="flex-1 bg-slate-700 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        s === 'cautiously optimistic'
                          ? 'bg-emerald-500'
                          : s === 'concerned'
                          ? 'bg-amber-500'
                          : s === 'excited'
                          ? 'bg-indigo-500'
                          : 'bg-slate-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 w-8 text-right">{pct}%</span>
                </div>
              )
            })}
          </div>
        </div>
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
          <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-3">
            Regional Distribution
          </h3>
          <div className="space-y-2">
            {regions.filter((r) => r !== 'All').map((r) => {
              const count = voters.filter((v) => v.region === r).length
              const pct = Math.round((count / voters.length) * 100)
              return (
                <div key={r} className="flex items-center gap-2">
                  <span className="text-xs w-24 text-slate-300">{r}</span>
                  <div className="flex-1 bg-slate-700 rounded-full h-3">
                    <div
                      className="h-3 rounded-full bg-blue-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 w-8 text-right">{pct}%</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
