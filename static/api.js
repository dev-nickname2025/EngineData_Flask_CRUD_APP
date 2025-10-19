const apiUrl = '/api/engine';

export async function getEngineData() {
    const res = await fetch(apiUrl);
    return res.json();
}

export async function addEngineData(data) {
    const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
}

export async function updateEngineData(id, data) {
    const res = await fetch(`${apiUrl}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });
    return res.json();
}

export async function deleteEngineData(id) {
    const res = await fetch(`${apiUrl}/${id}`, {method: 'DELETE'});
    return res.json();
}