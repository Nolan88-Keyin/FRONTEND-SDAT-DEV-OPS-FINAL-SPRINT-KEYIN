import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchFlights } from './fetchFlights.js';

describe('fetchFlights', () => {

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    // Test retrieving flights successfully
    it('should return a list of flights', async () => {
        const flights = [
            { id: 1, flightNumber: 'AC101', status: 'SCHEDULED' },
            { id: 2, flightNumber: 'WS404', status: 'DELAYED' }
        ];

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => flights
        }));

        const result = await fetchFlights();

        expect(result).toEqual(flights);
    });

    // Test when there are no flights
    it('should return an empty array', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => []
        }));

        const result = await fetchFlights();

        expect(result).toEqual([]);
    });

    // Test an unsuccessful API request
    it('should throw an error when the request fails', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: false,
            status: 500
        }));

        await expect(fetchFlights()).rejects.toThrow('HTTP 500');
    });

    // Test an invalid API response
    it('should throw an error for invalid flight data', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ message: 'Invalid data' })
        }));

        await expect(fetchFlights()).rejects.toThrow(
            'Invalid flights response'
        );
    });
});