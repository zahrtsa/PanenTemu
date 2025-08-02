const loginRequiredLinks = document.querySelectorAll('.login-required');
loginRequiredLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); 
        Swal.fire({
            title: 'Peringatan!',
            text: 'Anda perlu login terlebih dahulu untuk mengakses fitur ini.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Login Sekarang',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = '/views/auth/login.html'; 
            }
        });
    });
 });