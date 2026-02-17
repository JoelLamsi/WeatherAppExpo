import { useCallback, useEffect, useRef, useState } from "react";
import { WeatherResponse } from "../types/weather";
import { fetchWeather } from "../services/weatherService";

export function useWeather(initialQuery = 'Oulu') {
    const [weather, setWeather] = useState<WeatherResponse | null>(null)
    const [query, setQuery] = useState<string>(initialQuery)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<Error | null>(null)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)
    const controllerRef = useRef<AbortController | null>(null)

    useEffect(() => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)

        timeoutRef.current = setTimeout(async () => {
            controllerRef.current?.abort()
            const controller = new AbortController()
            controllerRef.current = controller
            
            try {
                setLoading(true)
                setError(null)
                const data: WeatherResponse = await fetchWeather(query, controller.signal)
                setWeather(data)
            } catch (err: any) {
                if (err?.name === 'AbortError') return
                setError(new Error(`No results for ${query.trim()}`))
                setWeather(null)
            } finally {
                setLoading(false)
            }
        }, 700)
    }, [query])

    return { weather, query, setQuery, loading, error } as const
}