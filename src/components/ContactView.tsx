import React, { useState } from 'react';
import { ChevronRight, Mail, Phone, MapPin, Check } from 'lucide-react';
import { StoreConfig, ActiveRoute } from '../types/store';

interface ContactViewProps {
  config: StoreConfig;
  onNavigate: (route: ActiveRoute) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  config,
  onNavigate,
}) => {
  const { brand } = config;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim()) nextErrors.message = 'Please enter your message.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="pt-20 pb-20 bg-canvas min-h-[75vh]">
      <div className="bg-surface border-b border-line py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted mb-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-accent cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-charcoal font-medium">Contact</span>
          </nav>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Contact {brand.name}
          </h1>
          <p className="text-sm text-muted mt-2 max-w-xl">
            Reach out for sizing assistance, private appointments, or order enquiries.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-surface border border-line rounded-[6px] space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Store &amp; Client Care
              </h2>
              <div className="space-y-3 text-sm text-charcoal">
                {brand.contact.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <span>{brand.contact.email}</span>
                  </div>
                )}
                {brand.contact.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <span>{brand.contact.phone}</span>
                  </div>
                )}
                {brand.contact.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <span>{brand.contact.address}</span>
                  </div>
                )}
                {brand.contact.hours && (
                  <p className="text-xs text-muted pt-2 border-t border-line">
                    {brand.contact.hours}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 bg-paper border border-line rounded-[6px] space-y-4">
                <div className="inline-flex items-center gap-2 text-accent font-semibold text-sm">
                  <Check className="w-5 h-5" />
                  <span>Enquiry Received</span>
                </div>
                <p className="text-sm text-charcoal leading-relaxed">
                  Thank you for writing to {brand.name}. Our team will respond to your message shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[44px] px-5 py-2.5 bg-paper border border-accent text-accent text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 bg-paper border border-line rounded-[6px] space-y-5"
              >
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Send an Enquiry
                </h2>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-h-[44px] px-3 py-2 bg-canvas border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3 py-2 bg-canvas border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98000 00000"
                      className="w-full min-h-[44px] px-3 py-2 bg-canvas border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share sizing questions or appointment preferences..."
                    className="w-full px-3 py-2 bg-canvas border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] px-7 py-3 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] transition-colors cursor-pointer"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
