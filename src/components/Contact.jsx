import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, MapPin, Clock, ArrowUpRight, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Contact form submitted:', data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-28 bg-brand-card/40 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">Inquiries</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-2 mb-6">Start Your Story With Us</h2>
            <p className="text-brand-muted text-xs font-light leading-relaxed mb-10">
              Siap meningkatkan standar identitas visual dan kehadiran digital brand Anda? Diskusikan ide Anda bersama kami.
            </p>

            <div className="space-y-6 text-xs text-brand-muted">
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="flex items-center gap-4 hover:text-brand-accent transition-colors group"
              >
                <Mail size={18} className="text-brand-accent" />
                <span>{companyInfo.contact.email}</span>
              </a>
              <a
                href="https://wa.me/6285710720912"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-brand-accent transition-colors group"
              >
                <MessageCircle size={18} className="text-green-500 group-hover:text-brand-accent transition-colors" />
                <span className="flex items-center gap-2">
                  {companyInfo.contact.phone}
                  <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded font-semibold uppercase tracking-wider">
                    WhatsApp
                  </span>
                </span>
              </a>
              <a
                href={companyInfo.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-brand-accent transition-colors group"
              >
                <MapPin size={18} className="text-brand-accent" />
                <span>{companyInfo.contact.address}</span>
              </a>
              <div className="flex items-center gap-4">
                <Clock size={18} className="text-brand-accent" />
                <span>{companyInfo.contact.hours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-brand-card p-8 md:p-10 rounded-2xl border border-brand-border">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {isSuccess && (
                <div className="p-4 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs rounded-lg text-center font-medium">
                  Terima kasih! Pesan Anda telah berhasil terkirim. Kami akan segera menghubungi Anda.
                </div>
              )}
              <div>
                <label className="block text-xs uppercase tracking-wider text-brand-muted mb-2">Full Name</label>
                <input
                  {...register('name', { required: 'Nama wajib diisi' })}
                  type="text"
                  className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-xs text-brand-text focus:outline-none focus:border-brand-accent"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-brand-muted mb-2">Email</label>
                  <input
                    {...register('email', {
                      required: 'Email wajib diisi',
                      pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' },
                    })}
                    type="email"
                    className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-xs text-brand-text focus:outline-none focus:border-brand-accent"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-brand-muted mb-2">Service Needed</label>
                  <select
                    {...register('service')}
                    className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-xs text-brand-text focus:outline-none focus:border-brand-accent"
                  >
                    <option value="Brand Identity">Brand Identity</option>
                    <option value="Logo Design">Logo Design</option>
                    <option value="Photography">Photography</option>
                    <option value="Videography">Videography</option>
                    <option value="Social Media Management">Social Media Management</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-brand-muted mb-2">Project Details</label>
                <textarea
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  rows={4}
                  className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-xs text-brand-text focus:outline-none focus:border-brand-accent"
                  placeholder="Tell us about your brand goals..."
                />
                {errors.message && <p className="text-red-500 text-[10px] mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex justify-center items-center gap-2 py-4 rounded-full bg-brand-text text-brand-bg text-xs uppercase tracking-widest font-semibold hover:bg-brand-accent transition-colors"
              >
                {isSubmitting ? 'Sending...' : 'Send Inquiry'} <ArrowUpRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}