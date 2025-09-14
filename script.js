
var form = document.getElementById("FormSaya");
var hasil = document.getElementById("gatau");


form.addEventListener("submit", function (event) {
  event.preventDefault(); 


  var biawak = document.getElementById("biawak").value;
  var wow    = document.getElementById("wow").value;
  var wew    = document.getElementById("wew").value;
  var kaca   = document.getElementById("kaca").value;


  var cerita = `
    <h2>Cerita Sehari-hari</h2>
    <p><b>Pagi itu, ${biawak} terbangun dengan sinar matahari yang menembus ${kaca} kamarnya.
    Ia menyiapkan sarapan sederhana lalu duduk di teras sambil menikmati udara segar.</b></p>

    <p><b>Siang harinya, ${biawak} dan ${wow} pergi ke ${wew}.
    Mereka bercengkerama, berbagi cerita lucu, dan saling mendukung.
    Malam ditutup dengan kebersamaan hangat bersama keluarga sebelum akhirnya tertidur lelap.</b></p>
  `;


  hasil.style.display = "block";
  hasil.innerHTML = cerita;
});
