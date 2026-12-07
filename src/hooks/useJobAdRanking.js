import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getSavedCv } from '../utils/cvLibrary'
import { parseImportedCvData } from '../utils/cvForm'
import { rankCvsForJobAd } from '../utils/jobMatch'

// The matcher never reads uploaded images, so the kept copies drop them
// rather than hold every saved CV's photos in memory.
const withoutImages = (data) => ({
  ...data,
  photo: '',
  projects: Array.isArray(data.projects) ? data.projects.map((project) => ({ ...project, image: '' })) : data.projects,
})

const idle = (key) => ({ key, status: 'idle', entries: [], skippedCount: 0 })

// Ranks the saved CVs against the ATS panel's pasted job ad (1.7.23).
//
// Saved CVs are read only when compare() is called, never on mount or when
// the ad changes, so a visitor who never asks reads nothing. The CV open on
// screen is scored from its live data and is not read back. Once loaded, the
// ranking re-scores in memory as the ad or the CV changes.
//
// The loaded data is dropped (back to idle) when the ad is cleared or the
// saved list changes. The open CV's updatedAt is left out of that key so its
// auto-save doesn't reset the ranking.
export default function useJobAdRanking({ savedCvs = [], activeCv = null, formData, jobAd = '' }) {

  const activeId = activeCv?.id ?? null
  const hasAd = jobAd.trim() !== ''
  const dataKey = `${hasAd ? 1 : 0}#${savedCvs
    .map((cv) => (cv.id === activeId ? cv.id : `${cv.id}:${cv.updatedAt}`))
    .sort()
    .join('|')}`

  const [state, setState] = useState(() => idle(dataKey))
  // Reset while rendering when the ad is cleared or the list changed, so
  // loaded data never outlives either.
  if (state.key !== dataKey) setState(idle(dataKey))

  // The compare in flight may only land if nothing was reset since it began.
  const latestRef = useRef({ savedCvs, activeId, dataKey })
  const requestRef = useRef(0)
  useEffect(() => {
    latestRef.current = { savedCvs, activeId, dataKey }
  })
  // Any reset invalidates a compare still reading, even if the key comes back.
  useEffect(() => {
    requestRef.current += 1
  }, [dataKey])

  const compare = useCallback(async () => {
    const { savedCvs: list, activeId: openId, dataKey: startKey } = latestRef.current
    const request = ++requestRef.current
    setState({ ...idle(startKey), status: 'loading' })

    const results = await Promise.all(
      list
        .filter((cv) => cv.id !== openId)
        .map(async (cv) => {
          try {
            const record = await getSavedCv(cv.id)
            if (!record) return null
            return { id: cv.id, name: record.name ?? cv.name, formData: withoutImages(parseImportedCvData(record.data)) }
          } catch {
            return null
          }
        }),
    )
    if (request !== requestRef.current) return

    const entries = results.filter(Boolean)
    setState({ key: startKey, status: 'ready', entries, skippedCount: results.length - entries.length })
  }, [])

  const ranking = useMemo(() => {
    if (state.status !== 'ready') return null
    return rankCvsForJobAd(
      [
        ...state.entries,
        { id: activeCv?.id ?? '', name: activeCv?.name ?? '', formData, onScreen: true },
      ],
      jobAd,
    )
  }, [state, activeCv?.id, activeCv?.name, formData, jobAd])

  // One object per change, so the builder's memoised panels keep theirs.
  return useMemo(
    () => ({ status: state.status, ranking, skippedCount: state.skippedCount, compare }),
    [state.status, ranking, state.skippedCount, compare],
  )
}
