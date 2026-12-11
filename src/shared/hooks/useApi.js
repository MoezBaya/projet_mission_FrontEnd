// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/hooks/useApi.js
import { useCallback, useState } from 'react'

export function useApi(apiCall) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)

    try {
      const result = await apiCall(...args)
      setData(result)
      return result
    } catch (requestError) {
      setError(requestError)
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [apiCall])

  return { data, error, loading, execute }
}
