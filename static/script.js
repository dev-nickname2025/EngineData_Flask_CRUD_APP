import { getEngineData, addEngineData, updateEngineData, deleteEngineData } from "./api.js";

const form = document.getElementById("addForm");
const dataList = document.getElementById("dataList");

// load data
async function loadData() {
    try {
        const data = await getEngineData();
        dataList.innerHTML = data.map(d => `
            <div>
                ID: ${d.id} |
                Temp: <input id="temp-${d.id}" value="${d.temperature}">
                Rpm: <input id="rpm-${d.id}" value="${d.rpm}">
                Fuel: <input id="fuel-${d.id}" value="${d.fuel_level}">
                Status: <input id="status-${d.id}" value="${d.status}">
                <button onclick="handleUpdate(${d.id})">Update</button>
                <button onclick="handleDelete(${d.id})">Delete</button>
            </div>
        `).join('');
    } catch (err) {
        dataList.innerHTML = `<p style="color: red;">Error Loading Data: ${err}</p>`;
    }
}

// Add New Data
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newData = {
        temperature: parseFloat(document.getElementById('temperature').value),
        rpm: parseFloat(document.getElementById('rpm').value),
        fuel_level: parseFloat(document.getElementById('fuel_level').value),
        status: document.getElementById('status').value
    };
    await addEngineData(newData);
    form.reset();
    loadData();
});

// Update data
window.handleUpdate = async function(id) {
    const updated = {
        temperature: parseFloat(document.getElementById(`temp-${id}`).value),
        rpm: parseFloat(document.getElementById(`rpm-${id}`).value),
        fuel_level: parseFloat(document.getElementById(`fuel-${id}`).value),
        status: document.getElementById(`status-${id}`).value
    };
    await updateEngineData(id, updated);
    loadData();
};

// Delet data
window.handleDelete = async function(id) {
    await deleteEngineData(id);
    loadData();
};

loadData();