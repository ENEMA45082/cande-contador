'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const targetDate = new Date('2026-03-23T00:00:00');

    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  // Mantener el servidor activo haciendo ping cada 5 minutos
  useEffect(() => {
    const keepAlive = () => {
      fetch(window.location.href, { method: 'HEAD' })
        .catch(() => {}); // Ignorar errores
    };

    // Primera llamada después de 1 minuto
    const initialTimeout = setTimeout(keepAlive, 60000);
    
    // Luego cada 5 minutos
    const interval = setInterval(keepAlive, 300000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  const handleButtonClick = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          💕 Cuenta Regresiva 💕
        </h1>
        
        <p className={styles.subtitle}>
          Hasta que mi amor regrese
        </p>

        <div className={styles.countdown}>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.days}</div>
            <div className={styles.label}>Días</div>
          </div>
          <div className={styles.separator}>:</div>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.hours}</div>
            <div className={styles.label}>Horas</div>
          </div>
          <div className={styles.separator}>:</div>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.minutes}</div>
            <div className={styles.label}>Minutos</div>
          </div>
          <div className={styles.separator}>:</div>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.seconds}</div>
            <div className={styles.label}>Segundos</div>
          </div>
        </div>

        <p className={styles.waitingText}>
          💖 Te extraño cada día más... 💖
        </p>

        <button className={styles.loveButton} onClick={handleButtonClick}>
          ❤️ Touch ❤️
        </button>

        {showMessage && (
          <div className={styles.message}>
            ✨ I LOVE YOU ✨
          </div>
        )}
      </div>

      <div className={styles.hearts}>
        <span className={styles.heart}>❤️</span>
        <span className={styles.heart}>💖</span>
        <span className={styles.heart}>💗</span>
        <span className={styles.heart}>💕</span>
        <span className={styles.heart}>💓</span>
      </div>
    </div>
  );
}
