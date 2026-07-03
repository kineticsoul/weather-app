import type { Location } from '../types'
import { GEOCODE_URL } from '../constants';

interface GeocodeRaw {
    results?: Array<{ name: string; country?: string; latitude: number; longitude: number }>
}

export async function geocodeCity(city: string, signal?: AbortSignal): Promise<Location> {
    const res = await fetch(`${GEOCODE_URL}?name=${encodeURIComponent(city)}&count=1`, { signal })
    if (!res.ok) throw new Error(`Geocoding failed with status ${res.status}`)
    const data = (await res.json()) as GeocodeRaw
    const first = data.results?.[0]
    if (!first) throw new Error('City not found.')
    return { name: first.name, country: first.country ?? '', latitude: first.latitude, longitude: first.longitude }
}