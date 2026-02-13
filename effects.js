function floatingHearts() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.fontSize = Math.random() * 20 + 18 + "px";
    heart.style.pointerEvents = "none";
    heart.style.animation = "fall 5s linear forwards";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
  
  setInterval(floatingHearts, 500);
  
  const style = document.createElement("style");
  style.innerHTML = `
  @keyframes fall {
    to {
      transform: translateY(110vh);
      opacity: 0;
    }
  }
  `;
  document.head.appendChild(style);
