function generateUserId() {
  const huruf = "USR";
  const today = new Date();
  const dateStr =
    today.getDate().toString().padStart(2, "0") +
    (today.getMonth() + 1).toString().padStart(2, "0") +
    today.getFullYear().toString().slice(-2) +
    today.getSeconds().toString().padStart(2, "0");
  const karakter = "ABCDEFGHIJKLMNPQRSTUVWXYZ123456789";
  const randomChars = Array.from({ length: 5 }, () =>
    karakter.charAt(Math.floor(Math.random() * karakter.length))
  ).join("");

  return huruf + dateStr + randomChars;
}
document
  .getElementById("registerForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const profileImage = document.getElementById("profileImage").files[0];
    const nama = document.getElementById("nama").value;
    const password = document.getElementById("password").value;
    const nomorHp = document.getElementById("nomorHp").value;
    const role = document.getElementById("role").value;
    const alamat = document.getElementById("alamat").value;

    const userId = generateUserId();
    const reader = new FileReader();
    reader.onloadend = function () {
      const userData = {
        nama: nama,
        password: password,
        nomorHp: nomorHp,
        role: role,
        alamat: alamat,
        profileImage: reader.result,
        userId: userId,
      };
      let usersData = JSON.parse(localStorage.getItem("usersData")) || {};
      usersData[userId] = userData;

      localStorage.setItem("usersData", JSON.stringify(usersData));
      window.location.href = "view.html";
    };

    if (profileImage) {
      reader.readAsDataURL(profileImage);
    } else {
      const userData = {
        nama: nama,
        password: password,
        nomorHp: nomorHp,
        role: role,
        alamat: alamat,
        profileImage: null,
        userId: userId,
      };
      let usersData = JSON.parse(localStorage.getItem("usersData")) || {};
      usersData[userId] = userData;
      localStorage.setItem("usersData", JSON.stringify(usersData));
      window.location.href = "view.html";
    }
  });
