import React from 'react';
import { X, ArrowRight } from 'lucide-react';

export function ZoneModal({ zone, onClose, onNext, hasNext }) {
  if (!zone) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-tag" style={{ background: zone.color }}>
              <span>{zone.badge}</span>
              <span>•</span>
              <span>{zone.label.toUpperCase()}</span>
            </div>
            <h2 className="modal-title">{zone.heading}</h2>
            <div className="modal-hindi">{zone.hindi}</div>
          </div>

          <button className="modal-close" onClick={onClose} aria-label="Close panel">
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        <p className="modal-summary">{zone.summary}</p>

        <ul className="modal-list">
          {zone.items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <div className="modal-footer">
          <button className="hud-btn" onClick={onClose}>
            Back to Planet
          </button>
          {hasNext && (
            <button
              className="hud-btn"
              style={{ background: '#f1be48' }}
              onClick={onNext}
            >
              Next Zone <ArrowRight size={15} strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
