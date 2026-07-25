import React, { useState } from 'react';
import { MerchantProfile, SupportedLanguage } from '../types';
import { TranslationDictionary } from '../data/translations';
import {
  ShieldCheck,
  Building2,
  Phone,
  User,
  FileCheck,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Globe,
  HelpCircle,
  Save,
  Lock,
} from 'lucide-react';

interface ProfileVerificationProps {
  profile: MerchantProfile;
  onUpdateProfile: (updated: Partial<MerchantProfile>) => void;
  lang: TranslationDictionary;
  currentLang: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
}

export const ProfileVerification: React.FC<ProfileVerificationProps> = ({
  profile,
  onUpdateProfile,
  lang,
  currentLang,
  onChangeLanguage,
}) => {
  const [formData, setFormData] = useState<MerchantProfile>(profile);
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [showSuccessToast, setShowSuccessToast] = useState<string | null>(null);

  const handleInputChange = (field: keyof MerchantProfile, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setShowSuccessToast(lang.profileSaved);
    setTimeout(() => setShowSuccessToast(null), 4000);
  };

  const handleSendOtp = () => {
    if (!formData.phone || formData.phone.length < 10) {
      alert('Please enter a valid 10-digit mobile phone number first.');
      return;
    }
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (otpCode.length < 4) {
      alert('Please enter the 4-digit OTP sent to your phone (e.g. 1234).');
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      const todayStr = new Date().toLocaleDateString();
      const updated = {
        ...formData,
        isVerified: true,
        verificationDate: todayStr,
      };
      setFormData(updated);
      onUpdateProfile(updated);
      setOtpSent(false);
      setOtpCode('');
      setShowSuccessToast('✅ Store verified successfully via Mobile OTP!');
      setTimeout(() => setShowSuccessToast(null), 4000);
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="bg-emerald-600 text-white p-4 rounded-xl shadow-lg flex items-center justify-between animate-bounce">
          <div className="flex items-center gap-2 font-medium text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>{showSuccessToast}</span>
          </div>
          <button
            onClick={() => setShowSuccessToast(null)}
            className="text-xs bg-emerald-700 hover:bg-emerald-800 px-2.5 py-1 rounded-lg"
          >
            {lang.close}
          </button>
        </div>
      )}

      {/* Top Banner: Verification Badge Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold shrink-0">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-800">{formData.storeName || 'My Kirana Store'}</h2>
              {formData.isVerified ? (
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {lang.verified}
                </span>
              ) : (
                <span className="bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                  {lang.unverified}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {lang.merchantName}: <strong className="text-slate-700">{formData.merchantName}</strong> • {formData.businessType}
            </p>
          </div>
        </div>

        {/* Quick Language Switcher */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3">
          <Globe className="w-5 h-5 text-indigo-600 shrink-0" />
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block">
              Preferred Language
            </label>
            <select
              value={currentLang}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 py-1 px-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="en">English (English)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Merchant Profile Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-600" />
              {lang.merchantProfileTitle}
            </h3>
            <span className="text-xs text-slate-400">Manage Store Info</span>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang.storeName}
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={formData.storeName}
                  onChange={(e) => handleInputChange('storeName', e.target.value)}
                  placeholder="e.g. Sri Lakshmi Provision Store"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {lang.merchantName}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.merchantName}
                    onChange={(e) => handleInputChange('merchantName', e.target.value)}
                    placeholder="e.g. K. Suresh Kumar"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {lang.phoneNumber}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {lang.businessType}
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => handleInputChange('businessType', e.target.value)}
                  className="w-full py-2 px-3 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                >
                  <option value="Kirana & Provision Store">Kirana & Provision Store</option>
                  <option value="General & Supermarket">General & Supermarket</option>
                  <option value="Bakery & Dairy Shop">Bakery & Dairy Shop</option>
                  <option value="Medical & Pharmacy">Medical & Pharmacy</option>
                  <option value="Wholesale Distributor">Wholesale Distributor</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  {lang.gstAadhaar}
                </label>
                <div className="relative">
                  <FileCheck className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={formData.gstOrAadhaar}
                    onChange={(e) => handleInputChange('gstOrAadhaar', e.target.value)}
                    placeholder="33AAAAA0000A1Z5 or Aadhaar No."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all"
              >
                <Save className="w-4 h-4" />
                {lang.saveProfile}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Store Verification Badge & Mobile OTP */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Verification Status Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 mb-4">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-800">{lang.storeVerificationTitle}</h3>
            </div>

            {formData.isVerified ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-full mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 text-base">{lang.verified}</h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Your merchant store is verified via Mobile OTP & Aadhaar record.
                  </p>
                  {formData.verificationDate && (
                    <span className="text-[11px] text-emerald-600 font-mono block mt-2">
                      Verified on: {formData.verificationDate}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-amber-900 font-bold mb-0.5">Verification Pending</strong>
                    Verify your store phone number to unlock verified badge and secure cloud backup.
                  </div>
                </div>

                {!otpSent ? (
                  <button
                    onClick={handleSendOtp}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Smartphone className="w-4 h-4 text-indigo-400" />
                    {lang.verifyNow}
                  </button>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                    <p className="text-xs text-slate-600">
                      OTP sent to <strong className="text-slate-800">{formData.phone}</strong>. Enter code below (e.g., <code className="bg-slate-200 px-1 py-0.5 rounded font-mono">1234</code>):
                    </p>
                    <input
                      type="text"
                      maxLength={4}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="1234"
                      className="w-full text-center text-lg font-mono tracking-widest py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleVerifyOtp}
                        disabled={isVerifying}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 rounded-lg"
                      >
                        {isVerifying ? 'Verifying...' : lang.verifyOtpBtn}
                      </button>
                      <button
                        onClick={() => setOtpSent(false)}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs px-3 py-2 rounded-lg"
                      >
                        {lang.cancel}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Simple How-It-Works Guide */}
          <div className="bg-indigo-900 text-white rounded-2xl p-6 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-indigo-300">
              <HelpCircle className="w-5 h-5 text-indigo-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider">{lang.howItWorksTitle}</h4>
            </div>
            <div className="space-y-3 text-xs text-indigo-100 leading-relaxed">
              <p>{lang.howItWorksStep1}</p>
              <p>{lang.howItWorksStep2}</p>
              <p>{lang.howItWorksStep3}</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
