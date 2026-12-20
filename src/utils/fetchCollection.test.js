import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchCollection } from './fetchCollection.js';

describe('fetchCollection', () => {

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    // Test retrieving airports
    it('should return a list of airports', async () => {
        const airports = [
            { id: 1, name: "St. John's", code: 'YYT' },
            { id: 2, name: 'Toronto Pearson', code: 'YYZ' }
        ];

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                content: airports,
                totalPages: 1
            })
        }));

        const result = await fetchCollection('/api/airports');

        expect(result).toEqual(airports);
    });

    // Test an empty collection
    it('should return an empty array', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                content: [],
                totalPages: 0
            })
        }));

        const result = await fetchCollection('/api/airports');

        expect(result).toEqual([]);
    });

    // Test a failed API request
    it('should throw an error when the request fails', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: false,
            status: 500
        }));

        await expect(fetchCollection('/api/airports'))
            .rejects.toThrow('HTTP 500');
    });

    // Test an invalid collection response
    it('should throw an error for invalid data', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ message: 'Invalid data' })
        }));

        await expect(fetchCollection('/api/airports'))
            .rejects.toThrow('Invalid collection response');
    });

    // Test retrieving multiple pages
    it('should return items from multiple pages', async () => {
        vi.stubGlobal('fetch', vi.fn()
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    content: [{ id: 1, code: 'YYT' }],
                    totalPages: 2
                })
            })
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    content: [{ id: 2, code: 'YYZ' }],
                    totalPages: 2
                })
            }));

        const result = await fetchCollection('/api/airports');

        expect(result).toEqual([
            { id: 1, code: 'YYT' },
            { id: 2, code: 'YYZ' }
        ]);

        expect(fetch).toHaveBeenCalledTimes(2);
    });
});