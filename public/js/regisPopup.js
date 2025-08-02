document.getElementById('daftarButton').addEventListener('click', function () {
    Swal.fire({
      title: 'Pilih Jenis Pendaftaran',
      html: `
        <p>Silakan pilih untuk mendaftar sebagai:</p>
        <div style="text-align: center;">
          <button id="daftarPembeli" class="btn btn-primary mx-2">Pembeli</button>
          <button id="daftarPetani" class="btn btn-success mx-2">Petani</button>
        </div>
      `,
      showConfirmButton: false,
      showCancelButton: false,
      customClass: {
        popup: 'custom-popup',
      },
      willOpen: () => {
        const pembeliBtn = Swal.getPopup().querySelector('#daftarPembeli');
        pembeliBtn.addEventListener('click', () => {
          window.location.href = './auth/registpembeli.html';
        });
        const petaniBtn = Swal.getPopup().querySelector('#daftarPetani');
        petaniBtn.addEventListener('click', () => {
          window.location.href = './auth/registpetani.html';
        });
      },
      showCloseButton: true,
      closeButtonHtml: '&times;',
    });
  });