












 document.addEventListener("DOMContentLoaded", () => {

  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-visible");
      }
    });
  }, {
    threshold: 0.2
  });

  sections.forEach(section => observer.observe(section));

});







 const menuBtn = document.getElementById("menuBtn");
 const navLinks = document.getElementById("navLinks");

 // Toggle menu open / close
 menuBtn.addEventListener("click", () => {
   navLinks.classList.toggle("active");
 });

 // CLOSE MENU when a link is clicked
 navLinks.querySelectorAll("a").forEach(link => {
   link.addEventListener("click", () => {
     navLinks.classList.remove("active");
   });
 });
  /* Reset when resizing back to desktop */
 window.addEventListener("resize", () => {
   if (window.innerWidth > 768) {
    navLinks.classList.remove("active");
  }
 });
