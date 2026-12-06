import { useEffect } from "react";

export default function CinematicExperience() {
  useEffect(() => {
    const progress = document.querySelector(".cinematic-progress");

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

      if (progress) {
        progress.style.width = `${percentage}%`;
      }
    };

    const revealElements = document.querySelectorAll(
      "section:not(.hero-section), section:not(.hero-section) h2, section:not(.hero-section) p, section:not(.hero-section) img"
    );

    revealElements.forEach((element) => {
      element.classList.add("cinematic-reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    const hero = document.querySelector(".hero-section");
    const heroInner = document.querySelector(".hero-inner");

    const handleParallax = () => {
      const scrollY = window.scrollY;

      if (heroInner && window.innerWidth > 768) {
        heroInner.style.setProperty(
          "--hero-shift",
          `${Math.min(scrollY * 0.12, 85)}px`
        );
      }

      updateProgress();
    };

    const handlePointer = (event) => {
      if (window.innerWidth < 900) return;

      const cards = document.querySelectorAll(
        ".visual-card, section:not(.hero-section) [style*='borderRadius']"
      );

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();

        if (
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom
        ) {
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;

          if (card.classList.contains("visual-card")) {
            card.style.setProperty("--tilt-x", `${-y * 5}deg`);
            card.style.setProperty("--tilt-y", `${x * 7}deg`);
            card.classList.add("is-tilting");
          }
        } else if (card.classList.contains("visual-card")) {
          card.classList.remove("is-tilting");
        }
      });
    };

    const magneticButtons = document.querySelectorAll(
      ".button-primary, .button-ghost, .nav-resume"
    );

    const magneticMove = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      event.currentTarget.style.transform =
        `translate(${x * 0.08}px, ${y * 0.12}px)`;
    };

    const magneticReset = (event) => {
      event.currentTarget.style.transform = "";
    };

    magneticButtons.forEach((button) => {
      button.addEventListener("mousemove", magneticMove);
      button.addEventListener("mouseleave", magneticReset);
    });

    window.addEventListener("scroll", handleParallax, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("mousemove", handlePointer, { passive: true });

    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleParallax);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("mousemove", handlePointer);

      magneticButtons.forEach((button) => {
        button.removeEventListener("mousemove", magneticMove);
        button.removeEventListener("mouseleave", magneticReset);
      });

      if (hero && heroInner) {
        heroInner.style.removeProperty("--hero-shift");
      }
    };
  }, []);

  return (
    <>
      <div className="cinematic-progress" />
      <div className="cinematic-grain" />
      <div className="cinematic-cursor-glow" />
    </>
  );
}
