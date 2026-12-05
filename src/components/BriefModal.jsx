import { useEffect, useRef, useState } from "react";
import { IG_DM_URL, IG_HANDLE, IG_URL, WA_NUMBER } from "../data/content";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

let lastAnnouncedCopyMsg = "";

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export default function BriefModal({ briefText, open, onClose }) {
  const dialogRef = useRef(null);
  const timerRef = useRef(null);
  const [copyState, setCopyState] = useState("idle"); // 'idle' | 'copied' | 'failed'
  const [tipMessage, setTipMessage] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without closedby="any"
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
  }, [open, onClose]);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleCopy = async () => {
    if (!briefText) return;
    clearTimeout(timerRef.current);
    setCopyState("idle");
    setTipMessage("");

    let ok = false;
    try {
      await navigator.clipboard.writeText(briefText);
      ok = true;
    } catch {
      ok = legacyCopy(briefText);
    }

    let message = ok ? "Pesan berhasil disalin" : "Gagal menyalin otomatis";
    if (message === lastAnnouncedCopyMsg) {
      message += "\u00A0";
    }
    lastAnnouncedCopyMsg = message;

    requestAnimationFrame(() => {
      setCopyState(ok ? "copied" : "failed");
      setTipMessage(message);
    });

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      setTipMessage("");
    }, 2400);
  };

  const waHref = WA_NUMBER
    ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(briefText)}`
    : "";

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      className="modal-dialog brief-dialog"
      aria-labelledby="brief-dialog-title"
    >
      <div className="brief-dialog__inner">
        <div className="lightbox-header">
          <span className="badge-pill badge-pill--lavender">Ringkasan Konsultasi</span>
          <form method="dialog">
            <button
              type="submit"
              className="modal-close-btn"
              aria-label="Tutup jendela ringkasan"
            >
              ✕
            </button>
          </form>
        </div>

        <h1 id="brief-dialog-title" className="brief-dialog__title">
          Rencana acara siap dikirim
        </h1>
        <p className="brief-dialog__sub">
          Salin ringkasan di bawah ini lalu kirimkan ke admin resmi{" "}
          <strong>{IG_HANDLE}</strong> agar pengecekan slot tanggal &amp; pricelist
          lebih cepat.
        </p>

        <pre
          className="brief-snippet"
          role="region"
          aria-label="Teks ringkasan rencana acara"
          tabIndex={0}
        >
          <code id="brief-snippet-code">{briefText}</code>
        </pre>

        <div className="brief-dialog__actions">
          <span className="copy-wrap">
            <button
              type="button"
              className="btn btn--plum copy-trigger-btn"
              data-copied={copyState === "copied" ? "" : undefined}
              data-failed={copyState === "failed" ? "" : undefined}
              onClick={handleCopy}
              autoFocus
            >
              <span className="copy-icon" aria-hidden="true">
                {copyState === "copied" ? "✓" : "⧉"}
              </span>
              <span>
                {copyState === "copied" ? "Tersalin" : "Salin Ringkasan"}
              </span>
            </button>
            <span
              className={`copy-tip ${copyState !== "idle" ? "is-visible" : ""}`}
              role="status"
            >
              {tipMessage}
            </span>
          </span>

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa"
            >
              <WhatsAppIcon />
              Lanjut ke WhatsApp
            </a>
          ) : (
            <a
              href={IG_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa"
            >
              <InstagramIcon />
              Kirim via DM {IG_HANDLE}
            </a>
          )}
        </div>

        {!waHref && (
          <p className="brief-dialog__note">
            Atau buka profil{" "}
            <a href={IG_URL} target="_blank" rel="noopener noreferrer">
              Instagram {IG_HANDLE}
            </a>{" "}
            dan klik tautan WhatsApp resmi di bio mereka setelah menyalin pesan di
            atas.
          </p>
        )}
      </div>
    </dialog>
  );
}
