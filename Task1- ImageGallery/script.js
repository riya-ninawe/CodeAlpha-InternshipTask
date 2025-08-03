function openImage(img) {
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox").style.display = "flex";
}
//closing image
function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}
//toggle
  const toggleButton = document.getElementById('toggle-theme');
  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });



  // Create close (X) button dynamically
window.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.createElement("div");
    closeBtn.innerHTML = "&times;";
    closeBtn.style.position = "absolute";
    closeBtn.style.top = "20px";
    closeBtn.style.right = "30px";
    closeBtn.style.fontSize = "50px";
    closeBtn.style.color = "white";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.zIndex = "1001";
    closeBtn.addEventListener("click", closeImage);
  
    const lightbox = document.getElementById("lightbox");
    lightbox.appendChild(closeBtn);
  });
  
  // Fade animation
  function openImage(img) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    lightboxImg.src = img.src;
    lightbox.style.display = "flex";
    lightbox.classList.add("fade-in");
  }
  
  function closeImage() {
    const lightbox = document.getElementById("lightbox");
    lightbox.classList.remove("fade-in");
    lightbox.style.display = "none";
  }
  
  // Optional: Background animated particles (confetti style)
  document.body.insertAdjacentHTML('beforeend', `
    <canvas id="bgCanvas" style="position:fixed;top:0;left:0;z-index:-1;width:100%;height:100%;pointer-events:none;"></canvas>
  `);
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const hearts = Array.from({length: 40}).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 10 + 5,
    speed: Math.random() * 1 + 0.5
  }));
  
  function drawHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,105,180,0.7)";
    hearts.forEach(h => {
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.size, 0, Math.PI * 2);
      ctx.fill();
      h.y += h.speed;
      if (h.y > canvas.height) {
        h.y = -10;
        h.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(drawHearts);
  }
  drawHearts();
  


 
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const galleryImages = document.querySelectorAll('.gallery img');

  let currentIndex = 0;
  let slideshowInterval;

  function showImage(index) {
    currentIndex = index;
    lightboxImg.src = galleryImages[currentIndex].src;
    lightbox.style.display = 'flex';
    startSlideshow(); // Auto move
  }

  function closeLightbox() {
    lightbox.style.display = 'none';
    stopSlideshow();
  }

  function showNextImage() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentIndex].src;
  }

  function showPrevImage() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentIndex].src;
  }

  // Start/Stop Slideshow
  function startSlideshow() {
    stopSlideshow(); 
    slideshowInterval = setInterval(showNextImage, 3000); // 3 sec delay
  }

  function stopSlideshow() {
    clearInterval(slideshowInterval);
  }

  // Image click
  galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
      showImage(index);
    });
  });


  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
      if (e.key === 'ArrowRight') showNextImage();
      if (e.key === 'ArrowLeft') showPrevImage();
      if (e.key === 'Escape') closeLightbox();
    }
  });

  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });



  function startSlideshow() {
    stopSlideshow(); 
    slideshowInterval = setInterval(showNextImage, 3000); // ✅
  }
  
  function stopSlideshow() {
    clearInterval(slideshowInterval); // ✅
  }
  








