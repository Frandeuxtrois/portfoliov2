// --- JAVASCRIPT DE ALTO IMPACTO (projects.js) ---

const app = new Vue({
  el: '#projects', // Select the wrapper id to be safe on both EN/ES
  data: {
    currentIndex: 0,
    totalCards: 4,
    visibleCards: 1 // Forzamos 1 para máximo impacto
  },
  computed: {
    maxIndex() {
      return Math.max(0, this.totalCards - this.visibleCards);
    },
    innerStyle() {
      return {
        transform: `translateX(-${this.currentIndex * (100 / this.totalCards)}%)`
      };
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.initTilt();
    });
  },
  methods: {
    next(event) {
      if (this.currentIndex < this.maxIndex) {
        this.currentIndex++;
      }
      if (event && event.currentTarget) {
        event.currentTarget.blur();
      }
    },
    prev(event) {
      if (this.currentIndex > 0) {
        this.currentIndex--;
      }
      if (event && event.currentTarget) {
        event.currentTarget.blur();
      }
    },
    initTilt() {
      const cards = document.querySelectorAll('.macbook-wrapper');

      cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left; // x position within the element
          const y = e.clientY - rect.top;  // y position within the element

          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          // Max rotation degrees
          const maxRotate = 8;

          // Calculate rotation based on cursor position relative to center
          const rotateX = ((y - centerY) / centerY) * -maxRotate;
          const rotateY = ((x - centerX) / centerX) * maxRotate;

          // Applied 1.02 scale here for the "hover" effect while tilting
          card.style.transform = `scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
          // Reset when mouse leaves
          card.style.transform = `scale(1) rotateX(0) rotateY(0)`;
        });
      });
    }
  }
});