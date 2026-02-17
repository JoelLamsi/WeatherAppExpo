import { OPENWEATHER_API_KEY } from '@env'
import { WeatherResponse } from '../types/weather'

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

export async function fetchWeather(city: string,
    signal?: AbortSignal
 ): Promise<WeatherResponse> {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`
    
    const response = await fetch(url, { signal })
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`)
    }
    const data: WeatherResponse = await response.json()
    return data
}