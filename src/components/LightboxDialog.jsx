import { useEffect, useRef } from "react";
import SmartImage from "./SmartImage";

export default function LightboxDialog({ item, onClose, onInquire }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
    let cleanupFallback = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = e.target === dialog && isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, [item, onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      className="modal-dialog lightbox-dialog"
      aria-labelledby="lightbox-heading"
    >
      {item && (
        <div className="lightbox-content">
          <div className="lightbox-media">
            <SmartImage
              src={item.image}
              alt={item.alt}
              width="720"
              height="864"
              loading="eager"
            />
          </div>

          <div className="lightbox-details">
            <div className="lightbox-header">
              <span className="badge-pill">{item.moment}</span>
              <form method="dialog">
                <button
                  type="submit"
                  className="modal-close-btn"
                  aria-label="Tutup detail foto"
                  autoFocus
                >
                  ✕
                </button>
              </form>
            </div>

            <h1 id="lightbox-heading" className="lightbox-title">
              {item.title}
            </h1>
            <p className="lightbox-meta">{item.meta}</p>
            <p className="lightbox-desc">{item.details}</p>

            {item.palette && (
              <div className="palette-block">
                <span className="palette-block__label">Palet Warna Referensi</span>
                <div className="palette-swatches" aria-hidden="true">
                  {item.palette.map((hex) => (
                    <span
                      key={hex}
                      className="palette-dot"
                      style={{ "--swatch": hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="lightbox-actions">
              <button
                type="button"
                className="btn btn--plum btn--full"
                onClick={() => {
                  const selected = item;
                  dialogRef.current?.close();
                  onInquire?.({
                    concept: selected.title,
                    moment: selected.moment,
                  });
                }}
              >
                Tanya Konsep Serupa →
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
