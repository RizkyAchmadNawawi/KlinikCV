"use strict";

(function() {
  window.addEventListener("load", init);

  function init() {
    let tombolHari = document.querySelectorAll(".btn-filter-hari");
    for (let i = 0; i < tombolHari.length; i++) {
      tombolHari[i].addEventListener("click", saringHari);
    }

    let tombolSlot = document.querySelectorAll(".btn-pilih-slot");
    for (let i = 0; i < tombolSlot.length; i++) {
      tombolSlot[i].addEventListener("click", tandaiSlotJadwal);
    }
  }

  function saringHari() {
    let hariDipilih = this.getAttribute("data-hari");

    let semuaTombol = document.querySelectorAll(".btn-filter-hari");
    for (let i = 0; i < semuaTombol.length; i++) {
      semuaTombol[i].classList.remove("aktif");
    }
    this.classList.add("aktif");

    let semuaBaris = document.querySelectorAll(".baris-jadwal");
    for (let i = 0; i < semuaBaris.length; i++) {
      let hariBaris = semuaBaris[i].getAttribute("data-hari");
      if (hariDipilih === "semua" || hariBaris === hariDipilih) {
        semuaBaris[i].classList.remove("sembunyi");
      } else {
        semuaBaris[i].classList.add("sembunyi");
      }
    }
  }

  function tandaiSlotJadwal() {
    let barisAktif = this.parentNode.parentNode;
    let selKolom = barisAktif.children;
    let namaMentor = selKolom[0].textContent;
    let waktuSesi = selKolom[2].textContent;

    let semuaBaris = document.querySelectorAll(".baris-jadwal");
    let semuaTombol = document.querySelectorAll(".btn-pilih-slot");

    for (let i = 0; i < semuaBaris.length; i++) {
      semuaBaris[i].classList.remove("table-success");
      semuaTombol[i].textContent = "Tandai Slot";
      semuaTombol[i].classList.remove("btn-success");
      semuaTombol[i].classList.add("btn-outline-primary");
    }

    barisAktif.classList.add("table-success");
    this.textContent = "Terpilih";
    this.classList.remove("btn-outline-primary");
    this.classList.add("btn-success");

    let teksStatus = document.getElementById("status-jadwal");
    teksStatus.textContent = "Jadwal pilihanmu: " + namaMentor + " (" + waktuSesi + "). Klik Lanjut Isi Formulir untuk mendaftar.";
  }
})();