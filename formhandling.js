document.getElementById("kritikForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();
    const hasil = document.getElementById("hasil");

    if (nama === "" || email === "" || pesan === "") {
        hasil.style.color = "red";
        hasil.textContent = "Semua wajib diisi";
        return;
    }

    hasil.style.color = "green";
    hasil.innerHTML = "Terima kasih " + nama + ", pesan Anda telah terkirim";
    document.getElementById("kritikForm").reset();
});
