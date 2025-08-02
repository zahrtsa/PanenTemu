var btnsIcnLove = document.querySelectorAll('.btnprdkall-icnlove');

btnsIcnLove.forEach(function (btn) {
    btn.addEventListener('click', function () {
        var icon = btn.querySelector(".iconprdkall-love");
        if (icon.classList.contains("far")) {
            icon.classList.remove("far");
            icon.classList.add("fas");
            icon.style.color = "red";
        } else {
            icon.classList.remove("fas");
            icon.classList.add("far");
            icon.style.color = "";
        }
    });
});