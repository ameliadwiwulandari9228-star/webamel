// Navigasi antar halaman
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    const target = link.getAttribute("data-target");
    sections.forEach(sec => {
      sec.classList.remove("active");
      if (sec.id === target) sec.classList.add("active");
    });
  });
});

// Tombol MY CERTIFICATE
document.getElementById("open-certificate").addEventListener("click", e => {
  e.preventDefault();
  sections.forEach(sec => sec.classList.remove("active"));
  document.getElementById("certificate").classList.add("active");
});

// Tombol kembali ke SKILL
document.getElementById("back-skill").addEventListener("click", e => {
  e.preventDefault();
  sections.forEach(sec => sec.classList.remove("active"));
  document.getElementById("skill").classList.add("active");
});

// Filter sertifikat berdasarkan kategori
const certButtons = document.querySelectorAll(".category-buttons a");
const certGrids = document.querySelectorAll(".certificate-grid");
const singleCert = document.getElementById("ccnaCertificate");

certButtons.forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    certButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    certGrids.forEach(grid => grid.classList.remove("active"));
    singleCert.classList.remove("active");

    const target = btn.getAttribute("data-cert");
    if (target === "ccna") singleCert.classList.add("active");
    else document.getElementById(target).classList.add("active");
  });
});
