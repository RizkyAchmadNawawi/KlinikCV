"use strict";

const DaftarPage = (function() {
  const KUNCI_PENYIMPANAN = "klinikcv_daftar_antrean";

  window.addEventListener("load", init);

  function init() {
    let formDaftar = document.getElementById("form-pendaftaran");
    if (formDaftar !== null) {
      formDaftar.addEventListener("submit", prosesPendaftaran);
    }

    let btnReset = document.getElementById("btn-reset-form");
    if (btnReset !== null) {
      btnReset.addEventListener("click", bersihkanFormulir);
    }

    let btnCek = document.getElementById("btn-cek-antrean");
    if (btnCek !== null) {
      btnCek.addEventListener("click", cariStatusAntrean);
    }

    muatAntreanTerakhir();
  }

  function ambilSemuaAntrean() {
    try {
      let dataMentah = window.localStorage.getItem(KUNCI_PENYIMPANAN);
      if (dataMentah === null) {
        return [];
      }
      return JSON.parse(dataMentah);
    } catch (err) {
      return [];
    }
  }

  function simpanSemuaAntrean(daftarData) {
    try {
      window.localStorage.setItem(KUNCI_PENYIMPANAN, JSON.stringify(daftarData));
    } catch (err) {
      // Abaikan jika browser membatasi penyimpanan lokal
    }
  }

  function muatAntreanTerakhir() {
    let daftar = ambilSemuaAntrean();
    if (daftar.length > 0) {
      let terakhir = daftar[daftar.length - 1];
      tampilkanKartuTiket(terakhir);
    }
  }

  function prosesPendaftaran(event) {
    event.preventDefault();

    let inputNama = document.getElementById("namaLengkap");
    let inputEmail = document.getElementById("emailPeserta");
    let inputWa = document.getElementById("noWhatsapp");
    let selectLayanan = document.getElementById("pilihLayanan");
    let selectJadwal = document.getElementById("pilihJadwal");
    let textTujuan = document.getElementById("catatanTujuan");
    let cekSetuju = document.getElementById("setujuSyarat");

    let semuaValid = true;

    if (!validasiField(inputNama, inputNama.value.trim() !== "")) {
      semuaValid = false;
    }

    let nilaiEmail = inputEmail.value.trim();
    let emailValid = nilaiEmail !== "" && nilaiEmail.indexOf("@") > 0;
    if (!validasiField(inputEmail, emailValid)) {
      semuaValid = false;
    }

    if (!validasiField(inputWa, inputWa.value.trim() !== "")) {
      semuaValid = false;
    }

    if (!validasiField(selectLayanan, selectLayanan.value !== "")) {
      semuaValid = false;
    }

    if (!validasiField(selectJadwal, selectJadwal.value !== "")) {
      semuaValid = false;
    }

    if (!validasiField(textTujuan, textTujuan.value.trim() !== "")) {
      semuaValid = false;
    }

    if (!validasiField(cekSetuju, cekSetuju.checked === true)) {
      semuaValid = false;
    }

    if (!semuaValid) {
      let infoTiket = document.getElementById("info-tiket");
      infoTiket.textContent = "Periksa kembali kolom yang bertanda merah pada formulir.";
      infoTiket.classList.add("text-danger");
      return;
    }

    let statusDipilih = "Peserta Umum";
    let daftarRadio = document.querySelectorAll("input[name='statusPeserta']");
    for (let i = 0; i < daftarRadio.length; i++) {
      if (daftarRadio[i].checked === true) {
        statusDipilih = daftarRadio[i].value;
      }
    }

    let nomorAntrean = "KCV-" + Math.floor(1000 + Math.random() * 9000);
    let dataTiket = {
      kode: nomorAntrean,
      nama: inputNama.value.trim(),
      statusPeserta: statusDipilih,
      layanan: selectLayanan.value,
      jadwal: selectJadwal.value,
      tujuan: textTujuan.value.trim(),
      statusSesi: "Terjadwal (Tautan dikirim H-1 ke email)"
    };

    let daftar = ambilSemuaAntrean();
    daftar.push(dataTiket);
    simpanSemuaAntrean(daftar);

    tampilkanKartuTiket(dataTiket);
  }

  function validasiField(elemen, kondisiValid) {
    if (kondisiValid) {
      elemen.classList.remove("is-invalid");
      elemen.classList.add("is-valid");
      return true;
    } else {
      elemen.classList.remove("is-valid");
      elemen.classList.add("is-invalid");
      return false;
    }
  }

  function tampilkanKartuTiket(dataTiket) {
    let wadahTiket = document.getElementById("wadah-tiket");
    let infoTiket = document.getElementById("info-tiket");

    wadahTiket.innerHTML = "";
    infoTiket.classList.remove("text-danger");
    infoTiket.textContent = "Pengajuan tercatat! Simpan kode berikut untuk pengecekan:";

    let kotak = document.createElement("div");
    kotak.classList.add("border", "rounded", "p-3", "bg-light");

    let kodeJudul = document.createElement("p");
    kodeJudul.classList.add("fw-bold", "text-success", "mb-2");
    kodeJudul.textContent = "Kode Antrean: " + dataTiket.kode;

    let daftarDetail = document.createElement("ul");
    daftarDetail.classList.add("list-unstyled", "small", "mb-3");

    let barisData = [
      "Nama Peserta: " + dataTiket.nama,
      "Kategori: " + dataTiket.statusPeserta,
      "Layanan: " + dataTiket.layanan,
      "Jadwal Sesi: " + dataTiket.jadwal,
      "Target Posisi: " + dataTiket.tujuan
    ];

    for (let i = 0; i < barisData.length; i++) {
      let li = document.createElement("li");
      li.classList.add("mb-1");
      li.textContent = barisData[i];
      daftarDetail.appendChild(li);
    }

    let tombolHapusTiket = document.createElement("button");
    tombolHapusTiket.type = "button";
    tombolHapusTiket.classList.add("btn", "btn-outline-danger", "btn-sm");
    tombolHapusTiket.textContent = "Batalkan Pengajuan";

    tombolHapusTiket.addEventListener("click", function() {
      hapusAntreanByKode(dataTiket.kode);
      kotak.remove();
      infoTiket.textContent = "Pengajuan dibatalkan. Silakan isi formulir kembali jika ingin mendaftar.";
    });

    kotak.appendChild(kodeJudul);
    kotak.appendChild(daftarDetail);
    kotak.appendChild(tombolHapusTiket);
    wadahTiket.appendChild(kotak);
  }

  function hapusAntreanByKode(kodeHapus) {
    let daftar = ambilSemuaAntrean();
    let daftarBaru = [];
    for (let i = 0; i < daftar.length; i++) {
      if (daftar[i].kode !== kodeHapus) {
        daftarBaru.push(daftar[i]);
      }
    }
    simpanSemuaAntrean(daftarBaru);
  }

  function cariStatusAntrean() {
    let inputCari = document.getElementById("inputCariAntrean");
    let wadahHasil = document.getElementById("hasil-cek-antrean");
    let kataKunci = inputCari.value.trim().toUpperCase();

    wadahHasil.innerHTML = "";

    if (kataKunci === "") {
      let pesanKosong = document.createElement("p");
      pesanKosong.classList.add("small", "text-danger", "mb-0");
      pesanKosong.textContent = "Masukkan kode antrean terlebih dahulu.";
      wadahHasil.appendChild(pesanKosong);
      return;
    }

    let daftar = ambilSemuaAntrean();
    let ditemukan = null;

    for (let i = 0; i < daftar.length; i++) {
      if (daftar[i].kode.toUpperCase() === kataKunci) {
        ditemukan = daftar[i];
      }
    }

    if (ditemukan === null) {
      let pesanTidakAda = document.createElement("div");
      pesanTidakAda.classList.add("alert", "alert-warning", "small", "mb-0");
      pesanTidakAda.textContent = "Kode " + kataKunci + " tidak ditemukan. Pastikan kode sesuai bukti pendaftaran.";
      wadahHasil.appendChild(pesanTidakAda);
      return;
    }

    let kotakHasil = document.createElement("div");
    kotakHasil.classList.add("border", "border-success", "rounded", "p-3", "bg-light", "small");

    let lencana = document.createElement("span");
    lencana.classList.add("badge", "bg-success", "mb-2");
    lencana.textContent = ditemukan.statusSesi;

    let teksNama = document.createElement("p");
    teksNama.classList.add("fw-bold", "mb-1");
    teksNama.textContent = ditemukan.kode + " - " + ditemukan.nama;

    let teksJadwal = document.createElement("p");
    teksJadwal.classList.add("text-muted", "mb-0");
    teksJadwal.textContent = ditemukan.layanan + " (" + ditemukan.jadwal + ")";

    kotakHasil.appendChild(lencana);
    kotakHasil.appendChild(teksNama);
    kotakHasil.appendChild(teksJadwal);
    wadahHasil.appendChild(kotakHasil);
  }

  function bersihkanFormulir() {
    let formDaftar = document.getElementById("form-pendaftaran");
    formDaftar.reset();

    let semuaInput = formDaftar.querySelectorAll(".form-control, .form-select, .form-check-input");
    for (let i = 0; i < semuaInput.length; i++) {
      semuaInput[i].classList.remove("is-valid", "is-invalid");
    }
  }
  return {
    init: init
  };
})();

window.addEventListener("load", DaftarPage.init);
