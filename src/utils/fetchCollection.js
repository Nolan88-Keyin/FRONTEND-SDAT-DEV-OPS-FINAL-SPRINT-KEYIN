export async function fetchCollection(endpoint, signal) {
    const items = [];
    let page = 0;
    let totalPages;
    do {
        const response = await fetch(`${endpoint}?page=${page}&size=100`, { signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.content) || !Number.isInteger(data.totalPages) || data.totalPages < 0) {
            throw new Error('Invalid collection response');
        }
        items.push(...data.content);
        totalPages = data.totalPages;
        page += 1;
    } while (page < totalPages);
    return items;
}
