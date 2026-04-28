// State Management
let currentUser = JSON.parse(localStorage.getItem('tracely_user')) || null;
let tasks = JSON.parse(localStorage.getItem('tracely_tasks')) || [
    { id: 1, title: 'Revisi Bab 1', deadline: '2026-05-10', status: 'pending' },
    { id: 2, title: 'Cari Referensi Jurnal', deadline: '2026-05-12', status: 'completed' }
];
let thesisStatus = localStorage.getItem('tracely_thesis_status') || 'Drafting';
let revisions = JSON.parse(localStorage.getItem('tracely_revisions')) || [];
let students = JSON.parse(localStorage.getItem('tracely_students')) || [
    {
        "nim": "202310370311001",
        "nama": "Ahmad Rizky",
        "prodi": "Informatika",
        "angkatan": 2023,
        "email": "ahmadrizky01@gmail.com",
        "status": "Aktif",
        "tahap": "Drafting"
    },
    {
        "nim": "202310370311002",
        "nama": "Siti Aisyah",
        "prodi": "Sistem Informasi",
        "angkatan": 2023,
        "email": "sitiaisyah02@gmail.com",
        "status": "Aktif",
        "tahap": "Review Pembimbing"
    },
    {
        "nim": "202210370311003",
        "nama": "Budi Santoso",
        "prodi": "Teknik Informatika",
        "angkatan": 2022,
        "email": "budisantoso03@gmail.com",
        "status": "Aktif",
        "tahap": "Revisi"
    },
    {
        "nim": "202110370311004",
        "nama": "Dewi Lestari",
        "prodi": "Sistem Informasi",
        "angkatan": 2021,
        "email": "dewilestari04@gmail.com",
        "status": "Cuti",
        "tahap": "Drafting"
    },
    {
        "nim": "202010370311005",
        "nama": "Rizal Pratama",
        "prodi": "Informatika",
        "angkatan": 2020,
        "email": "rizalpratama05@gmail.com",
        "status": "Lulus",
        "tahap": "ACC Skripsi"
    },
    {
        "nim": "20221070311469",
        "nama": "Satrio Rahardainto",
        "prodi": "Informatika",
        "angkatan": 2022,
        "email": "satriorahardainto@gmail.com",
        "status": "Aktif",
        "tahap": "Drafting"
    }
];

// Constants
const STATUS_STEPS = ['Drafting', 'Review Pembimbing', 'Revisi', 'ACC Skripsi'];

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    checkAuth();
});

function initTheme() {
    const savedTheme = localStorage.getItem('tracely_theme') || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('tracely_theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('tracely_theme', 'dark');
    }
}

function checkAuth() {
    const authSection = document.getElementById('auth-section');
    const appSection = document.getElementById('app-section');

    if (currentUser) {
        authSection.classList.add('hidden');
        appSection.classList.remove('hidden');
        renderSidebar();
        navigate('dashboard');
        updateUserProfile();
    } else {
        authSection.classList.remove('hidden');
        appSection.classList.add('hidden');
    }
}

function login(role) {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('error-message');
    
    // Reset error
    errorDiv.classList.add('hidden');
    errorDiv.innerText = '';

    // Validasi Email
    if (!email.endsWith('@gmail.com')) {
        errorDiv.innerText = 'Email harus menggunakan domain @gmail.com';
        errorDiv.classList.remove('hidden');
        return;
    }

    // Validasi Password Kosong
    if (!password) {
        errorDiv.innerText = 'Password tidak boleh kosong';
        errorDiv.classList.remove('hidden');
        return;
    }

    // Validasi Password Dosen
    if (role === 'dosen' && password !== 'dosen') {
        errorDiv.innerText = 'Password dosen salah!';
        errorDiv.classList.remove('hidden');
        return;
    }

    if (role === 'mahasiswa') {
        const student = students.find(s => s.email.toLowerCase() === email.toLowerCase());
        if (!student) {
            errorDiv.innerText = 'Email mahasiswa tidak terdaftar dalam sistem!';
            errorDiv.classList.remove('hidden');
            return;
        }
        currentUser = {
            name: student.nama,
            email: student.email,
            role: 'mahasiswa',
            nim: student.nim,
            prodi: student.prodi
        };
        // Sinkronisasi status skripsi dari data mahasiswa
        thesisStatus = student.tahap;
        localStorage.setItem('tracely_thesis_status', thesisStatus);
    } else {
        currentUser = {
            name: 'Dr. Andi (Dosen)',
            email: email,
            role: 'dosen'
        };
    }

    localStorage.setItem('tracely_user', JSON.stringify(currentUser));
    checkAuth();
}

function logout() {
    localStorage.removeItem('tracely_user');
    currentUser = null;
    checkAuth();
}

function updateUserProfile() {
    document.getElementById('user-name').innerText = currentUser.name;
    document.getElementById('user-role').innerText = currentUser.role;
    
    // Update avatar letter
    const avatar = document.querySelector('.h-10.w-10.bg-blue-100');
    if (avatar) {
        avatar.innerText = currentUser.name.charAt(0).toUpperCase();
    }
}

function renderSidebar() {
    const navLinks = document.getElementById('nav-links');
    const links = [
        { id: 'dashboard', icon: 'fas fa-home', label: 'Dashboard' },
        { id: 'tasks', icon: 'fas fa-tasks', label: 'Kelola Tugas', role: 'mahasiswa' },
        { id: 'tracking', icon: 'fas fa-chart-line', label: 'Tracking Skripsi', role: 'mahasiswa' },
        { id: 'upload', icon: 'fas fa-upload', label: 'Upload Revisi', role: 'mahasiswa' },
        { id: 'students', icon: 'fas fa-users', label: 'Daftar Mahasiswa', role: 'dosen' },
        { id: 'feedback', icon: 'fas fa-comments', label: 'Berikan Feedback', role: 'dosen' }
    ];

    navLinks.innerHTML = links
        .filter(link => !link.role || link.role === currentUser.role)
        .map(link => `
            <button onclick="navigate('${link.id}')" class="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                <i class="${link.icon}"></i>
                <span>${link.label}</span>
            </button>
        `).join('');
}

function navigate(pageId) {
    const contentArea = document.getElementById('content-area');
    const pageTitle = document.getElementById('page-title');
    
    switch(pageId) {
        case 'dashboard':
            pageTitle.innerText = 'Dashboard';
            renderDashboard(contentArea);
            break;
        case 'tasks':
            pageTitle.innerText = 'Kelola Tugas';
            renderTasks(contentArea);
            break;
        case 'tracking':
            pageTitle.innerText = 'Tracking Skripsi';
            renderTracking(contentArea);
            break;
        case 'upload':
            pageTitle.innerText = 'Upload Revisi';
            renderUpload(contentArea);
            break;
        case 'students':
            pageTitle.innerText = 'Daftar Mahasiswa';
            renderStudentList(contentArea);
            break;
        case 'feedback':
            const nim = new URLSearchParams(window.location.search).get('nim');
            pageTitle.innerText = 'Berikan Feedback';
            renderFeedbackForm(contentArea, nim);
            break;
    }
}

// Pages Rendering Functions
function renderDashboard(container) {
    if (currentUser.role === 'mahasiswa') {
        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 class="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Tugas Pending</h3>
                    <p class="text-3xl font-bold text-blue-600 dark:text-blue-400">${tasks.filter(t => t.status === 'pending').length}</p>
                </div>
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 class="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Status Skripsi</h3>
                    <p class="text-xl font-bold text-green-600 dark:text-green-400">${thesisStatus}</p>
                </div>
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 class="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Deadline Terdekat</h3>
                    <p class="text-lg font-bold text-orange-500 dark:text-orange-400">10 Mei 2026</p>
                </div>
            </div>
            <div class="mt-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 class="text-lg font-bold mb-4 dark:text-white">Aktivitas Terakhir</h3>
                <div class="space-y-4">
                    <div class="flex items-center space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                        <div class="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                            <i class="fas fa-file-upload"></i>
                        </div>
                        <div>
                            <p class="font-medium dark:text-gray-200">Berhasil upload Revisi Bab 2</p>
                            <p class="text-xs text-gray-400">2 jam yang lalu</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 class="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Total Mahasiswa</h3>
                    <p class="text-3xl font-bold text-blue-600 dark:text-blue-400">${students.length}</p>
                </div>
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 class="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Menunggu Feedback</h3>
                    <p class="text-3xl font-bold text-orange-500 dark:text-orange-400">${students.filter(s => s.tahap === 'Review Pembimbing').length}</p>
                </div>
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 class="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Sudah ACC</h3>
                    <p class="text-3xl font-bold text-green-600 dark:text-green-400">${students.filter(s => s.tahap === 'ACC Skripsi').length}</p>
                </div>
            </div>
        `;
    }
}

function renderTasks(container) {
    container.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div class="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <h3 class="font-bold dark:text-white">Daftar Tugas</h3>
                <button onclick="addTask()" class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">Tambah Tugas</button>
            </div>
            <table class="w-full text-left">
                <thead class="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-xs uppercase">
                    <tr>
                        <th class="px-6 py-3">Nama Tugas</th>
                        <th class="px-6 py-3">Deadline</th>
                        <th class="px-6 py-3">Status</th>
                        <th class="px-6 py-3 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                    ${tasks.map(task => `
                        <tr class="dark:text-gray-300">
                            <td class="px-6 py-4 font-medium">${task.title}</td>
                            <td class="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">${task.deadline}</td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 rounded-full text-xs ${task.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400'}">
                                    ${task.status}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <button onclick="toggleTask(${task.id})" class="text-blue-600 dark:text-blue-400 hover:text-blue-800"><i class="fas fa-check"></i></button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderTracking(container) {
    const currentStepIndex = STATUS_STEPS.indexOf(thesisStatus);
    container.innerHTML = `
        <div class="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 class="font-bold mb-8 dark:text-white">Progress Skripsi Anda</h3>
            <div class="relative flex justify-between">
                <div class="absolute top-1/2 left-0 w-full h-1 bg-gray-100 dark:bg-gray-700 -translate-y-1/2 z-0"></div>
                <div class="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 z-0 transition-all duration-500" style="width: ${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%"></div>
                
                ${STATUS_STEPS.map((step, index) => `
                    <div class="relative z-10 text-center">
                        <div class="h-8 w-8 mx-auto rounded-full flex items-center justify-center ${index <= currentStepIndex ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 text-gray-300 dark:text-gray-500'}">
                            ${index < currentStepIndex ? '<i class="fas fa-check text-xs"></i>' : index + 1}
                        </div>
                        <p class="mt-2 text-xs font-medium ${index <= currentStepIndex ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}">${step}</p>
                    </div>
                `).join('')}
            </div>
            
            <div class="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <h4 class="font-bold text-blue-800 dark:text-blue-300 mb-2">Detail Status</h4>
                <p class="text-blue-600 dark:text-blue-400">Saat ini anda berada pada tahap <strong>${thesisStatus}</strong>. Pastikan semua masukan dari dosen pembimbing telah diperbaiki sebelum mengajukan langkah selanjutnya.</p>
            </div>
        </div>
    `;
}

function renderUpload(container) {
    container.innerHTML = `
        <div class="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 class="font-bold mb-6 dark:text-white">Upload Revisi Terbaru</h3>
            <div class="space-y-6">
                <div class="border-2 border-dashed border-gray-200 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-400 transition cursor-pointer">
                    <i class="fas fa-cloud-upload-alt text-4xl text-gray-300 dark:text-gray-500 mb-4"></i>
                    <p class="text-gray-500 dark:text-gray-400">Klik atau drag file PDF di sini</p>
                    <p class="text-xs text-gray-400 mt-2">Maksimal 10MB (PDF saja)</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Catatan Perubahan</label>
                    <textarea id="rev-note" class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500" rows="4" placeholder="Apa saja yang telah diperbaiki?"></textarea>
                </div>
                <button onclick="handleUpload()" class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">Kirim ke Pembimbing</button>
            </div>
        </div>
    `;
}

function renderStudentList(container) {
    container.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <table class="w-full text-left">
                <thead class="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-xs uppercase">
                    <tr>
                        <th class="px-6 py-3">Nama Mahasiswa</th>
                        <th class="px-6 py-3">NIM</th>
                        <th class="px-6 py-3">Prodi</th>
                        <th class="px-6 py-3">Tahap</th>
                        <th class="px-6 py-3">Status</th>
                        <th class="px-6 py-3 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                    ${students.map(student => `
                        <tr class="dark:text-gray-300">
                            <td class="px-6 py-4 font-medium">${student.nama}</td>
                            <td class="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">${student.nim}</td>
                            <td class="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">${student.prodi}</td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 rounded-full text-xs ${student.tahap === 'ACC Skripsi' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'}">
                                    ${student.tahap}
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 rounded-full text-xs ${student.status === 'Aktif' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : student.status === 'Lulus' ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}">
                                    ${student.status}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <button onclick="navigateFeedback('${student.nim}')" class="text-blue-600 dark:text-blue-400 hover:underline text-sm">Berikan Feedback</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function navigateFeedback(nim) {
    // Simpan nim ke URL untuk diproses oleh navigate()
    const url = new URL(window.location);
    url.searchParams.set('nim', nim);
    window.history.pushState({}, '', url);
    navigate('feedback');
}

function renderFeedbackForm(container, nim) {
    const student = students.find(s => s.nim === nim) || students[0];
    container.innerHTML = `
        <div class="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div class="mb-6">
                <button onclick="navigate('students')" class="text-blue-600 dark:text-blue-400 text-sm hover:underline mb-2 flex items-center">
                    <i class="fas fa-arrow-left mr-2"></i> Kembali ke Daftar
                </button>
                <h3 class="font-bold text-xl dark:text-white">Feedback untuk ${student.nama}</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400">${student.nim} - ${student.prodi}</p>
            </div>
            <div class="space-y-6">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Review File</label>
                    <div class="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                        <i class="far fa-file-pdf text-red-500 text-xl mr-3"></i>
                        <span class="flex-1 dark:text-gray-200">Skripsi_${student.nama.replace(' ', '_')}_Bab2.pdf</span>
                        <button class="text-blue-600 dark:text-blue-400 hover:text-blue-800"><i class="fas fa-download"></i></button>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Komentar/Masukan</label>
                    <textarea id="feedback-comment" class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500" rows="6" placeholder="Tulis feedback di sini..."></textarea>
                </div>
                <div class="flex gap-4">
                    <button onclick="submitFeedback('${student.nim}', 'Revisi')" class="flex-1 bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition">Minta Revisi</button>
                    <button onclick="submitFeedback('${student.nim}', 'ACC Skripsi')" class="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">ACC Skripsi</button>
                </div>
            </div>
        </div>
    `;
}

// Logic Functions
function addTask() {
    const title = prompt('Masukkan nama tugas:');
    if (title) {
        tasks.push({ id: Date.now(), title, deadline: '2026-06-01', status: 'pending' });
        localStorage.setItem('tracely_tasks', JSON.stringify(tasks));
        renderTasks(document.getElementById('content-area'));
    }
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t);
    localStorage.setItem('tracely_tasks', JSON.stringify(tasks));
    renderTasks(document.getElementById('content-area'));
}

function handleUpload() {
    alert('File berhasil diunggah! Status berubah menjadi Review Pembimbing.');
    thesisStatus = 'Review Pembimbing';
    localStorage.setItem('tracely_thesis_status', thesisStatus);
    navigate('tracking');
}

function submitFeedback(nim, nextStatus) {
    const comment = document.getElementById('feedback-comment').value;
    if (!comment) {
        alert('Silakan tulis komentar terlebih dahulu.');
        return;
    }

    // Update student local state
    students = students.map(s => s.nim === nim ? { ...s, tahap: nextStatus } : s);
    localStorage.setItem('tracely_students', JSON.stringify(students));

    // Jika yang diupdate adalah mahasiswa dummy 'Budi Mahasiswa' (nim simulasi)
    // kita juga update global thesisStatus untuk sisi mahasiswa
    if (nim === '202310370311003') { // Contoh: Budi Santoso
        thesisStatus = nextStatus;
        localStorage.setItem('tracely_thesis_status', thesisStatus);
    }

    alert(`Feedback untuk NIM ${nim} telah dikirim. Status mahasiswa kini: ${nextStatus}`);
    navigate('students');
}
