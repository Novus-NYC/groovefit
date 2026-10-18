"use client";
import { useEffect, useRef, useState } from "react";
import { gallery, instagram } from "../data";
import { Photo } from "./Visuals";
export function CommunityGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [current, setCurrent] = useState(0);
  const photo = gallery[current];
  const move = (offset: number) =>
    setCurrent((index) => (index + offset + gallery.length) % gallery.length);
  useEffect(
    () => () => {
      document.body.classList.remove("dialog-open");
    },
    [],
  );
  const close = () => {
    document.body.classList.remove("dialog-open");
    opener.current?.focus();
  };
  return (
    <section className="gallery-sec">
      <div className="shell">
        <div className="gallery">
          {gallery.map((item, index) => (
            <figure className={`g-item g-${index}`} key={item.image}>
              <button
                type="button"
                aria-label={`Open photo: ${item.caption}`}
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setCurrent(index);
                  dialog.current?.showModal();
                  document.body.classList.add("dialog-open");
                }}
              >
                <Photo image={item.image} alt={item.alt} />
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        <a
          className="text-link"
          href={instagram}
          target="_blank"
          rel="noreferrer"
        >
          <span>More on Instagram @groovefit ↗</span>
        </a>
      </div>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-labelledby="dialog-caption"
        onClose={close}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom
          )
            dialog.current?.close();
        }}
      >
        <Photo image={photo.image} alt={photo.alt} />
        <div className="dialog-bar">
          <p id="dialog-caption" aria-live="polite">
            {current + 1} / {gallery.length} · {photo.caption}
          </p>
          <div>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous photo"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next photo"
            >
              →
            </button>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
