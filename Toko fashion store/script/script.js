
// DATA PRODUK
const produk = [
    {
        id: 1,
        nama: "Blouse Putih",
        harga: 100000,
        kategori: "Atasan",
        gambar: "../images/blouse.jpg"
    },
    {
        id: 2,
        nama: "Kemeja Putih",
        harga: 120000,
        kategori: "Atasan",
        gambar: "../images/kemeja.jpg"
    },
    {
        id: 3,
        nama: "Kaos Casual",
        harga: 85000,
        kategori: "Atasan",
        gambar: "../images/kaos.jpg"
    },
    {
        id: 4,
        nama: "Celana Jeans",
        harga: 175000,
        kategori: "Bawahan",
        gambar:"../images/celana.jpg"
    },
    {
        id: 5,
        nama: "Rok Wanita",
        harga: 130000,
        kategori: "Bawahan",
        gambar: "../images/rok.jpg"
    },
    {
        id: 6,
        nama: "Handbag",
        harga: 150000,
        kategori: "Aksesori",
        gambar: "../images/handbag.png"
    },
    {
        id: 7,
        nama: "Kacamata Fashion",
        harga: 75000,
        kategori: "Aksesori",
        gambar: "../images/kacamata.jpg"
    },
    {
        id: 8,
        nama: "Jam Tangan",
        harga: 200000,
        kategori: "Aksesori",
        gambar: "../images/jam.jpg"
    }
];

// KERANJANG
let keranjang = [];
let kategoriAktif = "Semua";

// FORMAT RUPIAH
function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// MENAMPILKAN PRODUK
function tampilkanProduk(data = produk) {
    const tempat = document.getElementById("daftarProduk");

    if (!tempat) return;

    tempat.innerHTML = "";

    if (data.length === 0) {
        tempat.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    data.forEach(item => {
        tempat.innerHTML += `
            <div class="card">
                <img
                    src="${item.gambar}"
                    alt="${item.nama}"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x400/fce4ec/9c536c?text=Foto+Produk';"
                >
                <h3>${item.nama}</h3>
                <p>${item.kategori}</p>
                <p>${rupiah(item.harga)}</p>
                <button onclick="tambahKeranjang(${item.id})">
                    Tambah Keranjang
                </button>
            </div>
        `;
    });
}

// PENCARIAN PRODUK BERDASARKAN NAMA DAN KATEGORI
function cariProduk() {
    const kolom = document.getElementById("pencarian");

    const kata = kolom.value.toLowerCase().trim();

    const hasil = produk.filter(item =>
        (
            item.nama.toLowerCase().includes(kata) ||
            item.kategori.toLowerCase().includes(kata)
        ) &&
        (
            kategoriAktif === "Semua" ||
            item.kategori === kategoriAktif
        )
    );

    tampilkanProduk(hasil);
}

// FILTER KATEGORI
function filterKategori(kategori) {
    kategoriAktif = kategori;
    cariProduk();
}

// TAMBAH KERANJANG
function tambahKeranjang(id) {
    const item = produk.find(p => p.id === id);

    if (!item) return;

    const ada = keranjang.find(p => p.id === id);

    if (ada) {
        ada.jumlah++;
    } else {
        keranjang.push({
            id: item.id,
            nama: item.nama,
            harga: item.harga,
            kategori: item.kategori,
            gambar: item.gambar,
            jumlah: 1
        });
    }

    tampilkanKeranjang();

    alert(item.nama + " berhasil ditambahkan!");
}

// MENGHITUNG TOTAL
function hitungTotal() {
    return keranjang.reduce((jumlah, item) =>
        jumlah + (item.harga * item.jumlah), 0);
}

// MENAMPILKAN KERANJANG
function tampilkanKeranjang() {
    const tempat = document.getElementById("daftarKeranjang");

    if (!tempat) return;

    tempat.innerHTML = "";

    if (keranjang.length === 0) {
        tempat.innerHTML = "<p>Keranjang masih kosong.</p>";
    }

    keranjang.forEach(item => {
        tempat.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.nama}</strong>
                    <p>${rupiah(item.harga)} x ${item.jumlah}</p>
                </div>

                <div>
                    <button onclick="ubahJumlah(${item.id}, -1)">-</button>
                    ${item.jumlah}
                    <button onclick="ubahJumlah(${item.id}, 1)">+</button>
                    <button onclick="hapusProduk(${item.id})">
                        Hapus
                    </button>
                </div>
            </div>
        `;
    });

    const total = hitungTotal();

    const subtotal = document.getElementById("subtotal");
    const totalBelanja = document.getElementById("total");

    if (subtotal) {
        subtotal.textContent = "Subtotal: " + rupiah(total);
    }

    if (totalBelanja) {
        totalBelanja.textContent = "Total Belanja: " + rupiah(total);
    }
}

// TAMBAH DAN KURANGI JUMLAH
function ubahJumlah(id, perubahan) {
    const item = keranjang.find(p => p.id === id);

    if (!item) return;

    item.jumlah += perubahan;

    if (item.jumlah <= 0) {
        hapusProduk(id);
    } else {
        tampilkanKeranjang();
    }
}

// HAPUS PRODUK
function hapusProduk(id) {
    keranjang = keranjang.filter(item => item.id !== id);

    tampilkanKeranjang();
}

// MEMBUKA CHECKOUT
function bukaCheckout() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const checkout = document.getElementById("checkout");

    if (checkout) {
        checkout.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// PROSES CHECKOUT
const formCheckout = document.getElementById("formCheckout");

if (formCheckout) {
    formCheckout.addEventListener("submit", function(event) {

        event.preventDefault();

        if (keranjang.length === 0) {
            alert("Keranjang masih kosong!");
            return;
        }

        const nama = document.getElementById("nama").value.trim();
        const hp = document.getElementById("hp").value.trim();
        const email = document.getElementById("email").value.trim();
        const alamat = document.getElementById("alamat").value.trim();
        const pembayaran = document.getElementById("pembayaran").value;

        const nomor = hp.replace(/[\s-]/g, "");

        if (!/^(\+62|62|0)[0-9]{8,13}$/.test(nomor)) {
            alert("Nomor HP tidak valid!");
            return;
        }

        if (!nama || !email || !alamat || !pembayaran) {
            alert("Semua data harus diisi!");
            return;
        }

        const ringkasan = document.getElementById("ringkasan");

        if (!ringkasan) return;

        ringkasan.innerHTML = "";

        const judul = document.createElement("h2");
        judul.textContent = "Pesanan Berhasil Dibuat!";
        ringkasan.appendChild(judul);

        const dataPembeli = document.createElement("p");

        dataPembeli.textContent =
            "Nama: " + nama +
            " | HP: " + hp +
            " | Email: " + email +
            " | Alamat: " + alamat +
            " | Pembayaran: " + pembayaran;

        ringkasan.appendChild(dataPembeli);

        const daftar = document.createElement("ul");

        keranjang.forEach(item => {
            const li = document.createElement("li");

            li.textContent =
                item.nama + " x " + item.jumlah +
                " = " + rupiah(item.harga * item.jumlah);

            daftar.appendChild(li);
        });

        ringkasan.appendChild(daftar);

        const hasilTotal = document.createElement("h3");

        hasilTotal.textContent =
            "Total Pembayaran: " + rupiah(hitungTotal());

        ringkasan.appendChild(hasilTotal);

        alert("Terima kasih! Pesanan berhasil dibuat.");

        this.reset();

        keranjang = [];
        tampilkanKeranjang();
    });
}

// MENAMPILKAN PRODUK SAAT WEBSITE DIBUKA
tampilkanProduk();
tampilkanKeranjang();
