document.addEventListener("DOMContentLoaded", function () {
  const tipeSelect = document.querySelectorAll("select")[1]; // select ke-2 (tipe)
  const jenisSelect = document.querySelectorAll("select")[2]; // select ke-3 (jenis)
  const penumpangSelect = document.querySelectorAll("select")[3]; // select ke-4 (penumpang)

  tipeSelect.addEventListener("change", function () {
    if (tipeSelect.value === "Motor") {
      // Update pilihan jenis
      jenisSelect.innerHTML = `
                <option value="" disabled selected hidden>jenis</option>
                <option>Caferacer</option>
            `;

      // Update pilihan penumpang
      penumpangSelect.innerHTML = `
                <option value="" disabled selected hidden>Penumpang</option>
                <option>2</option>
            `;
    } else if (tipeSelect.value === "Mobil") {
      // Kembalikan pilihan jenis untuk mobil
      jenisSelect.innerHTML = `
                <option value="" disabled selected hidden>jenis</option>
                <option>SUV</option>
                <option>Hatchback</option>
                <option>Sport</option>
                <option>MPV</option>
            `;

      // Kembalikan pilihan penumpang untuk mobil
      penumpangSelect.innerHTML = `
                <option value="" disabled selected hidden>Penumpang</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
                <option>6</option>
            `;
    }
  });
  // references for the other controls
  const kotaSelect = document.querySelectorAll("select")[0]; // select ke-1 (kota)
  const searchBtn = document.getElementById("search-btn");
  const resultsDiv = document.getElementById("search-results");

  function generateResult() {
    const kota = kotaSelect ? kotaSelect.value : "";
    const tipe = tipeSelect ? tipeSelect.value : "";
    const jenis = jenisSelect ? jenisSelect.value : "";
    const penumpang = penumpangSelect ? penumpangSelect.value : "";

    if (!kota || !tipe || !jenis || !penumpang) {
      if (resultsDiv) {
        resultsDiv.innerHTML = `<p class="msg error">Silakan pilih semua opsi sebelum mencari.</p>`;
      }
      return;
    }

    const summary = `
      <div class="result-card">
        <h4>Hasil Pencarian</h4>
        <p><strong>Kota:</strong> ${kota}</p>
        <p><strong>Tipe:</strong> ${tipe}</p>
        <p><strong>Jenis:</strong> ${jenis}</p>
        <p><strong>Penumpang:</strong> ${penumpang}</p>
      </div>
    `;

    if (resultsDiv) {
      resultsDiv.innerHTML = summary;
    }
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", generateResult);
  }
});
