"use client";

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Hexagon class
    class Hexagon {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 30 + 20;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.005;
        this.opacity = Math.random() * 0.15 + 0.05;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x > canvas.width + this.size) this.x = -this.size;
        if (this.x < -this.size) this.x = canvas.width + this.size;
        if (this.y > canvas.height + this.size) this.y = -this.size;
        if (this.y < -this.size) this.y = canvas.height + this.size;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const x = this.size * Math.cos(angle);
          const y = this.size * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Circuit Line class
    class CircuitLine {
      constructor() {
        this.isVertical = Math.random() > 0.5;
        if (this.isVertical) {
          this.x = Math.random() * canvas.width;
          this.y1 = Math.random() * canvas.height;
          this.length = Math.random() * 200 + 100;
        } else {
          this.y = Math.random() * canvas.height;
          this.x1 = Math.random() * canvas.width;
          this.length = Math.random() * 200 + 100;
        }
        this.speed = Math.random() * 0.5 + 0.2;
        this.offset = 0;
        this.opacity = Math.random() * 0.1 + 0.03;
      }

      update() {
        this.offset += this.speed;
        if (this.offset > 20) this.offset = 0;
      }

      draw() {
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([15, 15]);
        ctx.lineDashOffset = -this.offset;
        ctx.beginPath();
        if (this.isVertical) {
          ctx.moveTo(this.x, this.y1);
          ctx.lineTo(this.x, this.y1 + this.length);
        } else {
          ctx.moveTo(this.x1, this.y);
          ctx.lineTo(this.x1 + this.length, this.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Square class
    class Square {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 40 + 15;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.008;
        this.opacity = Math.random() * 0.12 + 0.04;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x > canvas.width + this.size) this.x = -this.size;
        if (this.x < -this.size) this.x = canvas.width + this.size;
        if (this.y > canvas.height + this.size) this.y = -this.size;
        if (this.y < -this.size) this.y = canvas.height + this.size;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    // Wave lines
    class WaveLine {
      constructor() {
        this.y = Math.random() * canvas.height;
        this.amplitude = Math.random() * 30 + 20;
        this.frequency = Math.random() * 0.01 + 0.005;
        this.speed = Math.random() * 0.02 + 0.01;
        this.opacity = Math.random() * 0.08 + 0.02;
        this.phase = Math.random() * Math.PI * 2;
      }

      update() {
        this.phase += this.speed;
      }

      draw() {
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 5) {
          const y = this.y + Math.sin(x * this.frequency + this.phase) * this.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    // Initialize shapes
    const hexagons = [];
    const squares = [];
    const circuitLines = [];
    const waveLines = [];

    for (let i = 0; i < 15; i++) {
      hexagons.push(new Hexagon());
    }
    for (let i = 0; i < 12; i++) {
      squares.push(new Square());
    }
    for (let i = 0; i < 20; i++) {
      circuitLines.push(new CircuitLine());
    }
    for (let i = 0; i < 5; i++) {
      waveLines.push(new WaveLine());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      // Draw wave lines
      waveLines.forEach(wave => {
        wave.update();
        wave.draw();
      });

      // Draw circuit lines
      circuitLines.forEach(line => {
        line.update();
        line.draw();
      });

      // Draw hexagons
      hexagons.forEach(hex => {
        hex.update();
        hex.draw();
      });

      // Draw squares
      squares.forEach(square => {
        square.update();
        square.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
