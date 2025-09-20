
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>

  
    document.addEventListener("DOMContentLoaded", () => {
      const h1 = document.querySelector("h1");
      const text = h1.textContent;
      const chars = text.split("");

      // Clear text and wrap each char in a span
      h1.innerHTML = "";
      chars.forEach(char => {
        const span = document.createElement("span");
        span.textContent = char === " " ? "\u00A0" : char;
        h1.appendChild(span);
      });

      const charSpans = h1.querySelectorAll("span");

      // Define rainbow colors
      const colors = [
        "#FF0000", // Red
        "#FF7700", // Orange
        "#FFFF00", // Yellow
        "#00FF00", // Green
        "#0088FF", // Blue
        "#A020F0", // Purple
        "#FF00AA"  // Pink
      ];

      // Apply rainbow colors to spans
      gsap.set(charSpans, {
        color: (i) => colors[i % colors.length]
      });

      // Animate from alternating vertical positions with stagger
      gsap.from(charSpans, {
        y: i => (i % 2 === 0 ? -50 : 50),
        opacity: 0,
        duration: 0.8,
        stagger: {
          amount: 0.5,
          from: "center"
        },
        ease: "back.out(1.2)"
      });
    });