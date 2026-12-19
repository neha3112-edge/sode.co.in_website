"use client";

interface UniversityCTAProps {
  onOpenEnquire: () => void;
}

export default function UniversityCTA({ onOpenEnquire }: UniversityCTAProps) {
  return (
    <section className="cta-strip">
      <div className="container">
        <div className="cta-container">
          <div className="cta-text">
            <h3>Need clarification?</h3>
            <p>Interact with experts, Get free consultation.</p>
          </div>
          <button
            type="button"
            className="cta-btn enquireNowBtn cursor-pointer"
            onClick={onOpenEnquire}
          >
            <i className="fa fa-phone" aria-hidden="true" /> Talk to Experts
          </button>
        </div>
      </div>
    </section>
  );
}
