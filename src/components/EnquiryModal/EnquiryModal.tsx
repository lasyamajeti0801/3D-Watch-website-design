import { useEffect, useRef, useState } from 'react';
import { X, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { MagneticButton } from '../MagneticButton/MagneticButton';

export type EnquiryMode = 'Private Viewing' | 'Concierge Consultation';

interface EnquiryModalProps {
  isOpen: boolean;
  initialType?: EnquiryMode;
  onClose: () => void;
}

interface FormValues {
  fullName: string;
  email: string;
  country: string;
  enquiryType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  country?: string;
  message?: string;
}

export function EnquiryModal({
  isOpen,
  initialType = 'Private Viewing',
  onClose,
}: EnquiryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    country: '',
    enquiryType: initialType,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);

  useEffect(() => {
    setValues((prev) => ({ ...prev, enquiryType: initialType }));
    setSubmittedDemo(false);
    setErrors({});
  }, [initialType, isOpen]);

  // Focus management and Escape-to-close
  useEffect(() => {
    if (!isOpen) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => firstInputRef.current?.focus(), 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      prevFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!values.country.trim()) {
      next.country = 'Please indicate your country or city.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a brief note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Portfolio demonstration: validate locally and explicitly inform the visitor
    // that no backend or email dispatch service is connected.
    setSubmittedDemo(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/88 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-xl bg-[#0D0D0D] border border-[#D4AF78]/25 p-6 sm:p-10 shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close private enquiry modal"
          className="absolute top-5 right-5 p-2 text-[#9A9894] hover:text-[#F5F0E8] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF78] mb-2">
            {BRAND_CONFIG.name} Concierge
          </p>
          <h2
            id="enquiry-modal-title"
            className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#F5F0E8]"
          >
            Private Enquiry
          </h2>
        </div>

        {/* Transparent Portfolio Demonstration Notice */}
        <div
          role="note"
          className="mb-6 flex items-start gap-3 border border-[#D4AF78]/25 bg-[#101010] p-3.5 text-xs leading-relaxed text-[#9A9894]"
        >
          <Info className="w-4 h-4 text-[#D4AF78] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{BRAND_CONFIG.concierge.demoNotice}</span>
        </div>

        {submittedDemo ? (
          <div className="py-8 text-center space-y-5">
            <CheckCircle2 className="w-10 h-10 text-[#D4AF78] mx-auto" aria-hidden="true" />
            <h3 className="font-serif-luxury text-2xl text-[#F5F0E8]">
              Demonstration Validation Complete
            </h3>
            <p className="text-sm text-[#9A9894] max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-[#F5F0E8]">{values.fullName}</span>. Your{' '}
              <span className="text-[#D4AF78]">{values.enquiryType}</span> form passed
              client-side validation. Because this site is a portfolio demonstration with
              no live email backend configured, no message was transmitted.
            </p>
            <div className="pt-3 flex justify-center gap-4">
              <MagneticButton
                type="button"
                variant="secondary"
                onClick={() => {
                  setSubmittedDemo(false);
                  setValues({
                    fullName: '',
                    email: '',
                    country: '',
                    enquiryType: initialType,
                    message: '',
                  });
                }}
              >
                Reset Form
              </MagneticButton>
              <MagneticButton type="button" variant="primary" onClick={onClose}>
                Return to Experience
              </MagneticButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="enquiry-full-name"
                className="block text-[10px] uppercase tracking-[0.25em] text-[#9A9894] mb-1.5"
              >
                Full Name *
              </label>
              <input
                ref={firstInputRef}
                id="enquiry-full-name"
                type="text"
                required
                value={values.fullName}
                onChange={(e) => {
                  setValues((v) => ({ ...v, fullName: e.target.value }));
                  if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'err-fullname' : undefined}
                placeholder="e.g. Alexander Sterling"
                className="w-full bg-[#050505] border border-[#D4AF78]/25 focus:border-[#D4AF78] px-4 py-3 text-sm text-[#F5F0E8] placeholder:text-[#9A9894]/40 transition-colors"
              />
              {errors.fullName && (
                <p id="err-fullname" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E59A7E]">
                  <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-[10px] uppercase tracking-[0.25em] text-[#9A9894] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, email: e.target.value }));
                    if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  placeholder="name@domain.com"
                  className="w-full bg-[#050505] border border-[#D4AF78]/25 focus:border-[#D4AF78] px-4 py-3 text-sm text-[#F5F0E8] placeholder:text-[#9A9894]/40 transition-colors"
                />
                {errors.email && (
                  <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E59A7E]">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-country"
                  className="block text-[10px] uppercase tracking-[0.25em] text-[#9A9894] mb-1.5"
                >
                  Country *
                </label>
                <input
                  id="enquiry-country"
                  type="text"
                  required
                  value={values.country}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, country: e.target.value }));
                    if (errors.country) setErrors((er) => ({ ...er, country: undefined }));
                  }}
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? 'err-country' : undefined}
                  placeholder="Switzerland"
                  className="w-full bg-[#050505] border border-[#D4AF78]/25 focus:border-[#D4AF78] px-4 py-3 text-sm text-[#F5F0E8] placeholder:text-[#9A9894]/40 transition-colors"
                />
                {errors.country && (
                  <p id="err-country" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E59A7E]">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {errors.country}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-type"
                className="block text-[10px] uppercase tracking-[0.25em] text-[#9A9894] mb-1.5"
              >
                Enquiry Type
              </label>
              <select
                id="enquiry-type"
                value={values.enquiryType}
                onChange={(e) => setValues((v) => ({ ...v, enquiryType: e.target.value }))}
                className="w-full bg-[#050505] border border-[#D4AF78]/25 focus:border-[#D4AF78] px-4 py-3 text-sm text-[#F5F0E8] transition-colors"
              >
                <option value="Private Viewing">Private Viewing</option>
                <option value="Concierge Consultation">Concierge Consultation</option>
                <option value="Collector Acquisition">Collector Acquisition</option>
                <option value="Digital Collaboration">Brand Experience Collaboration</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-[10px] uppercase tracking-[0.25em] text-[#9A9894] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="enquiry-message"
                rows={4}
                required
                value={values.message}
                onChange={(e) => {
                  setValues((v) => ({ ...v, message: e.target.value }));
                  if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
                placeholder="Share your preferred salon, dates, or inquiry details..."
                className="w-full bg-[#050505] border border-[#D4AF78]/25 focus:border-[#D4AF78] px-4 py-3 text-sm text-[#F5F0E8] placeholder:text-[#9A9894]/40 transition-colors resize-none"
              />
              {errors.message && (
                <p id="err-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E59A7E]">
                  <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <span className="text-[11px] text-[#9A9894]">
                Local validation demo · No live transmission
              </span>
              <MagneticButton type="submit" variant="primary">
                Validate Demo Enquiry
              </MagneticButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
