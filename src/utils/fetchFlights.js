export async function fetchFlights(signal) {
    const response = await fetch('/flights', { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Invalid flights response');
    return data;
}
