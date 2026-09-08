import React, { useState } from 'react';
import { 
  Building2, 
  Mail, 
  User, 
  Phone, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  X,
  Sparkles,
  ShieldCheck,
  Loader2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PilotRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PilotRequestModal: React.FC<PilotRequestModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const modal = t.pilotModal;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    jurisdiction: 'Tamil Nadu (Urban Local Body)',
    parcelVolume: '10,000 - 50,000 Parcels',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API registration of pilot request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div 
        className="relative w-full max-w-2xl bg-[#0F0F0F] rounded-2xl border border-[#262626] shadow-2xl shadow-black/90 p-6 sm:p-8 overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-[#181818] text-[#888888] hover:text-white border border-[#282828] transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#132A1C] border border-[#255C3A] text-[#3ECF8E] flex items-center justify-center mx-auto shadow-lg shadow-[#3ECF8E]/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-serif text-white font-bold" style={{ fontFamily: 'Georgia, serif' }}>
              {modal.successTitle}
            </h3>

            <p className="text-sm text-[#AAAAAA] max-w-md mx-auto leading-relaxed">
              {modal.successDesc
                .replace('{name}', formData.name)
                .replace('{email}', formData.email)
                .replace('{organization}', formData.organization || 'your organization')}
            </p>

            <div className="p-4 rounded-xl bg-[#141414] border border-[#222222] text-xs text-[#888888] max-w-md mx-auto text-left space-y-1">
              <div><strong>{modal.successJur || modal.jurisdictionLabel}:</strong> {formData.jurisdiction}</div>
              <div><strong>{modal.successVol || modal.parcelVolumeLabel}:</strong> {formData.parcelVolume}</div>
              <div><strong>{modal.successPlatform || 'Platform'}:</strong> Unikorn360 GeoProperty Enterprise Edition</div>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-[#3ECF8E] text-black font-bold text-xs rounded-xl hover:bg-[#34B87D] transition cursor-pointer"
            >
              {modal.returnBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161616] border border-[#262626] text-[10px] font-bold text-[#3ECF8E] uppercase tracking-[0.2em] mb-3">
                {modal.tag}
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                {modal.title}
              </h3>
              
              <p className="text-xs text-[#888888] mt-1">
                {modal.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#CCCCCC] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#777777]" />
                  <span>{modal.nameLabel}</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={modal.namePlaceholder || "e.g., S. Vignesh"}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs placeholder-[#555555] focus:outline-none focus:border-[#3ECF8E] transition"
                />
              </div>

              {/* Official Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#CCCCCC] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#777777]" />
                  <span>{modal.emailLabel}</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={modal.emailPlaceholder || "vignesh@municipality.gov.in"}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs placeholder-[#555555] focus:outline-none focus:border-[#3ECF8E] transition"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#CCCCCC] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#777777]" />
                  <span>{modal.phoneLabel}</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98400 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs placeholder-[#555555] focus:outline-none focus:border-[#3ECF8E] transition"
                />
              </div>

              {/* Organization / ULB */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#CCCCCC] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#777777]" />
                  <span>{modal.orgLabel}</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="e.g. Tambaram City Municipal Corporation"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs placeholder-[#555555] focus:outline-none focus:border-[#3ECF8E] transition"
                />
              </div>

              {/* Jurisdiction */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#CCCCCC] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#777777]" />
                  <span>{modal.jurisdictionLabel}</span>
                </label>
                <select
                  value={formData.jurisdiction}
                  onChange={(e) => setFormData({ ...formData, jurisdiction: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs focus:outline-none focus:border-[#3ECF8E] transition"
                >
                  <option value="Tamil Nadu (Urban Local Body)">{modal.jurisdictionOptions.tnUlb}</option>
                  <option value="Greater Chennai Corporation Zone">{modal.jurisdictionOptions.gccZone}</option>
                  <option value="Other State Municipal Body">{modal.jurisdictionOptions.otherState}</option>
                  <option value="Private Property Appraisal Firm">{modal.jurisdictionOptions.privateAppraisal}</option>
                </select>
              </div>

              {/* Parcel Volume */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#CCCCCC] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#777777]" />
                  <span>{modal.parcelVolumeLabel}</span>
                </label>
                <select
                  value={formData.parcelVolume}
                  onChange={(e) => setFormData({ ...formData, parcelVolume: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs focus:outline-none focus:border-[#3ECF8E] transition"
                >
                  <option value="Under 10,000 Parcels (Pilot Ward)">{modal.parcelVolumeOptions.under10k}</option>
                  <option value="10,000 - 50,000 Parcels">{modal.parcelVolumeOptions.from10kTo50k}</option>
                  <option value="50,000 - 200,000 Parcels">{modal.parcelVolumeOptions.from50kTo200k}</option>
                  <option value="200,000+ Parcels (City-Wide Rollout)">{modal.parcelVolumeOptions.above200k}</option>
                </select>
              </div>

            </div>

            {/* Additional Notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#CCCCCC]">
                {modal.notesLabel}
              </label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder={modal.notesPlaceholder || "Mention specific wards, commercial corridors, or existing TNGIS integration requirements..."}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-white text-xs placeholder-[#555555] focus:outline-none focus:border-[#3ECF8E] transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex items-center justify-between gap-4">
              <div className="text-[11px] text-[#777777] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3ECF8E]" />
                <span>{modal.privacyNote}</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-[#3ECF8E] hover:bg-[#34B87D] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#3ECF8E]/20 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{modal.submittingBtn}</span>
                  </>
                ) : (
                  <>
                    <span>{modal.submitBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
