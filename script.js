const quotes = [
    {
        quote: "Cara untuk memulai adalah berhenti berbicara dan mulai melakukan.",
        author: "Walt Disney"
    },
    {
        quote: "Jika Anda mencari orang yang akan mengubah hidup Anda, lihatlah di cermin.",
        author: "Anonim"
    },
    {
        quote: "Kesempatan tidak terjadi, Anda yang menciptakannya.",
        author: "Chris Grosser"
    },
    {
        quote: "Sukses bukanlah kunci kebahagiaan. Kebahagiaan adalah kunci kesuksesan.",
        author: "Albert Schweitzer"
    },
    {
        quote: "Satu-satunya cara untuk melakukan pekerjaan hebat adalah mencintai apa yang Anda lakukan.",
        author: "Steve Jobs"
    },
    {
        quote: "Motivasi adalah apa yang membuat Anda memulai. Kebiasaan adalah apa yang membuat Anda terus berjalan.",
        author: "Jim Ryun"
    },
    {
        quote: "Jangan hitung hari, buat hari-hari itu berarti.",
        author: "Muhammad Ali"
    },
    {
        quote: "Hidup adalah 10% apa yang terjadi pada Anda dan 90% bagaimana Anda menanggapinya.",
        author: "Charles R. Swindoll"
    },
    {
        quote: "Masa depan tergantung pada apa yang Anda lakukan hari ini.",
        author: "Mahatma Gandhi"
    }
];

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const generateBtn = document.getElementById('generate-btn');

/**
 * Fungsi utama untuk memilih kutipan acak dan memperbarui DOM.
 */
function generateQuote() {
    // Transisi Opacity (memberi efek fade-out sebelum ganti teks)
    quoteText.style.opacity = 0;
    quoteAuthor.style.opacity = 0;

    setTimeout(() => {
        // 1. Dapatkan indeks acak
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const randomQuote = quotes[randomIndex];

        // 2. Perbarui konten teks
        quoteText.textContent = randomQuote.quote;
        quoteAuthor.textContent = `— ${randomQuote.author}`;

        // Transisi Opacity kembali (memberi efek fade-in setelah ganti teks)
        quoteText.style.opacity = 1;
        quoteAuthor.style.opacity = 1;
    }, 200); // Tunggu 200ms (sesuai waktu transisi CSS) sebelum mengganti teks
}

// Tambahkan event listener ke tombol "Motivasi!"
generateBtn.addEventListener('click', generateQuote);

// Panggil sekali saat halaman dimuat untuk menampilkan kutipan pertama
document.addEventListener('DOMContentLoaded', generateQuote);