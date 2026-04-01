// Nama: Mirachel Cindejona
// NIM: 2401638
// Kelas: RPL 4C

// Soal A1
// Class yang dipanggil awalnya salah atau tidak sesuai dengan yang ada di file HTML
const btnPesan = document.querySelector(".banner-btn");

btnPesan.addEventListener("click", function (e) {
  e.preventDefault();
  alert("Promo aktif! Ongkir gratis untuk pesanan pertama Anda.");
});

// Soal A2
// Karena ini mengambil id tapi id tersebut tidak digunakan pada file HTML
const judulBanner = document.getElementById("promo-heading");
judulBanner.innerText = "🎉 Promo Spesial Hari Ini!";

// Soal A3
// pertama: nama class awalnya masih salah karena tidak sesuai dengan yang di HTML
// kedua: seletah class yang dipanggil itu dibenarkan, jumlahnya masih belum sesuai karena di perulangan salah harusnya < bukan <=
const cards = document.querySelectorAll(".restaurant-card");

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}

console.log("Jumlah restoran: " + total);

// Soal B1
const cardCategory = document.querySelectorAll(".category-item");

cardCategory.forEach(function (card) {
  card.addEventListener("click", function () {
    cardCategory.forEach(function (c) {
      c.classList.remove("active");
    });
    card.classList.add("active");
  });
});

// Soal B2
const searchInput = document.querySelector(".search-input");
const restaurantCards = document.querySelectorAll(".restaurant-card");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();

    restaurantCards.forEach((card) => {
      const restaurantName = card.querySelector("h3").innerText.toLowerCase();
      if (restaurantName.includes(searchTerm)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
}

// Soal B3
const btnKirim = document.getElementById("btn-kirim-ulasan");
const inputNama = document.getElementById("nama-reviewer");
const inputUlasan = document.getElementById("isi-ulasan");
const pesanUlasan = document.getElementById("pesan-ulasan");

if (btnKirim) {
  btnKirim.addEventListener("click", function () {
    const nama = inputNama.value.trim();
    const ulasan = inputUlasan.value.trim();

    if (nama === "") {
      pesanUlasan.innerText = "Nama tidak boleh kosong!";
      pesanUlasan.style.color = "#ef4444";
    } else if (ulasan === "") {
      pesanUlasan.innerText = "Ulasan tidak boleh kosong!";
      pesanUlasan.style.color = "#ef4444";
    } else if (ulasan.length < 10) {
      pesanUlasan.innerText = "Ulasan terlalu singkat. Minimal 10 karakter.";
      pesanUlasan.style.color = "#f97316";
    } else {
      pesanUlasan.innerText = `Terima kasih, ${nama}! Ulasanmu telah dikirim.`;
      pesanUlasan.style.color = "#22c55e";
      inputNama.value = "";
      inputUlasan.value = "";
    }
  });
}
