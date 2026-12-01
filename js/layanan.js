"use strict";

(function() {
  const MAKS_PILIHAN = 3;

  window.addEventListener("load", init);

  function init() {
    let tombolPilihList = document.querySelectorAll(".btn-pilih");
    for (let i = 0; i < tombolPilihList.length; i++) {
      tombolPilihList[i].addEventListener("click", tambahLayanan);
    }

    let tombolFilterList = document.querySelectorAll(".btn-filter");
    for (let i = 0; i < tombolFilterList.length; i++) {
      tombolFilterList[i].addEventListener("click", filterKategori);
    }

    let btnReset = document.getElementById("btn-reset");
    if (btnReset !== null) {
      btnReset.addEventListener("click", hapusSemuaPilihan);
    }
  }

  function filterKategori() {
    let kategoriDipilih = this.getAttribute("data-filter");

    let semuaTombolFilter = document.querySelectorAll(".btn-filter");
    for (let i = 0; i < semuaTombolFilter.length; i++) {
      semuaTombolFilter[i].classList.remove("aktif");
    }
    this.classList.add("aktif");

    let semuaKolom = document.querySelectorAll(".kolom-layanan");
    for (let i = 0; i < semuaKolom.length; i++) {
      let kategoriKartu = semuaKolom[i].getAttribute("data-kategori");
      if (kategoriDipilih === "semua" || kategoriKartu === kategoriDipilih) {
        semuaKolom[i].classList.remove("sembunyi");
      } else {
        semuaKolom[i].classList.add("sembunyi");
      }
    }
  }

  function tambahLayanan() {
    let daftarRingkasan = document.getElementById("daftar-ringkasan");
    let teksStatus = document.getElementById("status-pilihan");

    if (daftarRingkasan.children.length >= MAKS_PILIHAN) {
      teksStatus.textContent = "Maksimal 3 layanan dapat dipilih dalam satu kali pengajuan.";
      teksStatus.classList.add("text-danger");
      return;
    }

    let cardBody = this.parentNode;
    let kartu = cardBody.parentNode;
    let judulLayanan = cardBody.querySelector(".card-title").textContent;

    kartu.classList.add("kartu-terpilih");
    this.disabled = true;
    this.textContent = "Sudah Dipilih";

    let itemList = document.createElement("li");
    itemList.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center", "px-0");

    let spanNama = document.createElement("span");
    spanNama.textContent = judulLayanan;

    let tombolBatal = document.createElement("button");
    tombolBatal.type = "button";
    tombolBatal.textContent = "Batal";
    tombolBatal.classList.add("btn", "btn-outline-secondary", "btn-sm");

    tombolBatal.addEventListener("click", function() {
      itemList.remove();
      kartu.classList.remove("kartu-terpilih");
      let tombolAsal = cardBody.querySelector(".btn-pilih");
      tombolAsal.disabled = false;
      tombolAsal.textContent = "Pilih Layanan";
      perbaruiRingkasan();
    });

    itemList.appendChild(spanNama);
    itemList.appendChild(tombolBatal);
    daftarRingkasan.appendChild(itemList);

    perbaruiRingkasan();
  }

  function hapusSemuaPilihan() {
    let daftarRingkasan = document.getElementById("daftar-ringkasan");
    daftarRingkasan.innerHTML = "";

    let semuaKartu = document.querySelectorAll(".kartu-layanan");
    for (let i = 0; i < semuaKartu.length; i++) {
      semuaKartu[i].classList.remove("kartu-terpilih");
      let tombol = semuaKartu[i].querySelector(".btn-pilih");
      tombol.disabled = false;
      tombol.textContent = "Pilih Layanan";
    }

    perbaruiRingkasan();
  }

  function perbaruiRingkasan() {
    let daftarRingkasan = document.getElementById("daftar-ringkasan");
    let teksStatus = document.getElementById("status-pilihan");
    let btnLanjut = document.getElementById("btn-lanjut-daftar");
    let jumlah = daftarRingkasan.children.length;

    teksStatus.classList.remove("text-danger");

    if (jumlah === 0) {
      teksStatus.textContent = "Belum ada layanan yang dipilih. Maksimal 3 layanan per pengajuan.";
      btnLanjut.classList.add("disabled");
      btnLanjut.setAttribute("aria-disabled", "true");
    } else {
      teksStatus.textContent = "Terpilih " + jumlah + " dari maksimal " + MAKS_PILIHAN + " layanan.";
      btnLanjut.classList.remove("disabled");
      btnLanjut.setAttribute("aria-disabled", "false");
    }
  }
})();