// --- 1. SELEKSI ELEMEN DOM ---
const currentDateEl = document.getElementById('current-date');
const todoForm = document.getElementById('todo-form');
const todoTextInp = document.getElementById('todo-text');
const todoTargetDateInp = document.getElementById('todo-target-date'); 
const todoPriorityInp = document.getElementById('todo-priority');
const todoListBody = document.getElementById('todo-list-body');
const doneListBody = document.getElementById('done-list-body');
const btnDeleteAll = document.getElementById('btn-delete-all');

// --- 2. STATE UTAMA ---
let todoItems = [];

// --- 3. FUNGSI MENAMPILKAN WAKTU UTAMA DI HEADER ---
function displayCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    currentDateEl.innerText = today.toLocaleDateString('id-ID', options);
}

// Fungsi pembantu untuk mengubah format tanggal inputan (YYYY-MM-DD) menjadi teks lokal (Hari, Tanggal)
function formatUserDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateObj = new Date(dateString);
    return dateObj.toLocaleDateString('id-ID', options);
}

// --- 4. FUNGSI RENDER DATA KE TABEL ---
function renderTodos() {
    todoListBody.innerHTML = '';
    doneListBody.innerHTML = '';

    todoItems.forEach((item) => {
        let badgeClass = 'badge-low';
        if (item.priority === 'Medium') badgeClass = 'badge-medium';
        if (item.priority === 'High') badgeClass = 'badge-high';

        if (!item.isCompleted) {
            // KOLOM TO-DO (Menampilkan target hari pengerjaan tertentu)
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <input type="checkbox" onchange="toggleComplete(${item.id})">
                </td>
                <td>
                    <span>${item.task}</span>
                    <span class="task-date">📅 Jadwal: ${item.targetDate}</span>
                </td>
                <td>
                    <span class="badge ${badgeClass}">${item.priority}</span>
                </td>
                <td>
                    <button class="btn-delete-item" onclick="deleteSingleItem(${item.id})">Hapus</button>
                </td>
            `;
            todoListBody.appendChild(row);
        } else {
            // KOLOM DONE
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="strike-text">
                    ${item.task}
                    <span class="task-date">📅 Selesai (Rencana awal: ${item.targetDate})</span>
                </td>
                <td>
                    <span class="badge ${badgeClass}">${item.priority}</span>
                </td>
                <td>
                    <button class="btn-delete-item" onclick="deleteSingleItem(${item.id})">Hapus</button>
                </td>
            `;
            doneListBody.appendChild(row);
        }
    });
}

// --- 5. LOGIKA AKSI ---

// Tambah Agenda Baru berdasarkan Tanggal Tertentu
todoForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const newTask = {
        id: Date.now(),
        task: todoTextInp.value,
        priority: todoPriorityInp.value,
        targetDate: formatUserDate(todoTargetDateInp.value), // Mengambil hari tertentu dari user
        isCompleted: false
    };

    todoItems.push(newTask);
    renderTodos();
    todoForm.reset();
});

// Ubah Status Tugas
window.toggleComplete = function(id) {
    todoItems = todoItems.map(item => {
        if (item.id === id) {
            return { ...item, isCompleted: !item.isCompleted };
        }
        return item;
    });
    renderTodos();
};

// Hapus Satu Tugas
window.deleteSingleItem = function(id) {
    todoItems = todoItems.filter(item => item.id !== id);
    renderTodos();
};

// Hapus Semua Tugas
btnDeleteAll.addEventListener('click', function() {
    if (todoItems.length === 0) {
        alert('Daftar tugas kamu memang sudah kosong!');
        return;
    }
    if (confirm('Apakah kamu yakin ingin menghapus SELURUH tugas?')) {
        todoItems = [];
        renderTodos();
    }
});

// --- 6. INISIALISASI ---
displayCurrentDate();
renderTodos();