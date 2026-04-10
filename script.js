let defaultBooksList = [
    { id: 101, title: "Dilan", year: 2014, img: "Dilan.jpg" },
    { id: 102, title: "Laskar Pelangi", year: 2005, img: "laskar pelangi.webp" },
    { id: 103, title: "Bumi Manusia", year: 1980, img: "bumi manusia.webp" },
    { id: 104, title: "Laut Bercerita", year: 2017, img: "laut bercerita.webp" }
];

const bookContainer = document.getElementById('book-container');

function renderBooks() {
    bookContainer.innerHTML = ""; // Hapus konten lama
    
    if (defaultBooksList.length === 0) {
        bookContainer.innerHTML = "<p>Tidak ada buku dalam koleksi saat ini.</p>";
        return;
    }

    defaultBooksList.forEach((book, index) => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.img}" alt="Cover ${book.title}">
            <h3>${book.title}</h3>
            <p>Tahun: ${book.year}</p>
            <button class="btn-remove" onclick="deleteBookByIndex(${index})">Pilih</button>
        `;
        bookContainer.appendChild(card);
    });
}

function deleteBookByIndex(index) {
    if (confirm(`Apakah Anda yakin ingin menghapus buku "${defaultBooksList[index].title}"?`)) {
        defaultBooksList.splice(index, 1);
        renderBooks();
    }
}

const form = document.getElementById('loan-form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload
    let isFormValid = true;

    document.querySelectorAll('.error-msg').forEach(el => el.innerText = "");

    const nama = document.getElementById('nama_lengkap').value.trim();
    if (nama === "") {
        document.getElementById('err-nama').innerText = "Nama lengkap wajib diisi.";
        isFormValid = false;
    }

    const email = document.getElementById('email_mhs').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('err-email').innerText = "Format email tidak valid (contoh@mail.com).";
        isFormValid = false;
    }

    const durasi = document.getElementById('durasi_pinjam').value;
    if (durasi === "" || parseInt(durasi) <= 0) {
        document.getElementById('err-durasi').innerText = "Durasi harus diisi dan bernilai positif.";
        isFormValid = false;
    }

    if (isFormValid) {
        alert("Permohonan peminjaman Anda telah berhasil dikirim!");
        form.reset();
    }
});

const toggleButton = document.getElementById('dark-mode-toggle');

const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    toggleButton.innerText = currentTheme === 'dark' ? '🌙' : '🌙';
}

toggleButton.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        toggleButton.innerText = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        toggleButton.innerText = '🌙';
    }
});

renderBooks();