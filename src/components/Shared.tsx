import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, Volume2, X, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { buildLattice, placeNames } from "../lib/lattice";

export type Page =
  | "dashboard"
  | "materi"
  | "simulasi"
  | "kuis"
  | "latihan"
  | "tentang";
export type Navigate = (page: Page) => void;

export function BrandFish({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M40 17 55 9v29L40 30" fill="#078ac3" />
      <path d="m24 12 6-10 8 13" fill="#24bddb" />
      <ellipse cx="26" cy="25" rx="22" ry="17" fill="#ffad24" />
      <path
        d="M16 10c-6 10-6 20 0 30M33 10c-6 10-6 20 0 30"
        stroke="#fff"
        strokeWidth="6"
      />
      <path d="m22 32 7-8 8 9" fill="#f88914" />
      <circle cx="12.5" cy="22" r="3.3" fill="#163d62" />
      <path
        d="M8 30q4 4 8 0"
        stroke="#163d62"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  navigate,
  onSpeak,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  navigate: Navigate;
  onSpeak?: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <button className="back-link" onClick={() => navigate("dashboard")}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="heading-actions">
          {onSpeak && (
            <button
              className="icon-button"
              onClick={onSpeak}
              aria-label="Bacakan petunjuk"
              title="Bacakan petunjuk"
            >
              <Volume2 size={21} />
            </button>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

export function Modal({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key === "Tab") {
        const elements = panel.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]',
        );
        if (!elements?.length) return;
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === panel.current)
        ) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className={`modal-panel ${wide ? "modal-wide" : ""}`}
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ y: 24, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
      >
        <div className="modal-heading">
          <h2>{title}</h2>
          <button className="icon-button" aria-label="Tutup" onClick={onClose}>
            <X size={21} />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Celebration({ show }: { show: boolean }) {
  return show ? (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 26 }, (_, index) => (
        <i
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            backgroundColor: ["#ffb934", "#16c4ce", "#9c7cf4", "#fc7a9c"][
              index % 4
            ],
            animationDelay: `${(index % 7) * 0.12}s`,
            transform: `rotate(${index * 31}deg)`,
          }}
        />
      ))}
    </div>
  ) : null;
}

export function DiagonalTable({
  a,
  b,
  active = -1,
}: {
  a: number;
  b: number;
  active?: number;
}) {
  const data = buildLattice(a, b);
  return (
    <div className="table-scroll">
      <table className="diagonal-table">
        <caption>Penjumlahan diagonal dari kanan bawah</caption>
        <thead>
          <tr>
            <th>Nilai tempat</th>
            <th>Angka diagonal</th>
            <th>Simpanan masuk</th>
            <th>Total</th>
            <th>Tulis</th>
            <th>Simpan</th>
          </tr>
        </thead>
        <tbody>
          {data.diagonals.map((diagonal) => (
            <tr
              key={diagonal.power}
              className={active === diagonal.power ? "active-row" : ""}
            >
              <th>
                {placeNames[diagonal.power]}
                {diagonal.carryIn > 0 && (
                  <span className="carry-stored-badge">
                    +{diagonal.carryIn}
                  </span>
                )}
              </th>
              <td>
                {diagonal.values.join(" + ")}
                {diagonal.carryIn > 0 && (
                  <sup className="carry-sup"> +{diagonal.carryIn}</sup>
                )}
              </td>
              <td>
                {diagonal.carryIn > 0 ? (
                  <span className="table-carry-small">+{diagonal.carryIn}</span>
                ) : (
                  diagonal.carryIn
                )}
              </td>
              <td>{diagonal.total}</td>
              <td className="answer-digit">{diagonal.digit}</td>
              <td>
                {diagonal.carryOut > 0 ? (
                  <span className="table-carry-small">{diagonal.carryOut}</span>
                ) : (
                  diagonal.carryOut
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function XpLabel({ amount }: { amount: number }) {
  return (
    <span className="xp-label">
      <Sparkles size={14} /> +{amount} XP
    </span>
  );
}
