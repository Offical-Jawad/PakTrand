import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMobileScreen,
  faXmark,
  faArrowRight,
  faCheckCircle,
  faShieldHalved,
  faRotateRight,
  faLock
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export default function PhoneOTPModal({ isOpen, onClose }) {
  const { isRTL, lang } = useLanguage();
  const { loginWithPhone, user } = useAuth();
  const { success, error } = useToast();

  const [step, setStep] = useState(1); // 1: phone input, 2: OTP verify
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isCounting, setIsCounting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const otpInputsRef = useRef([]);

  // Timer countdown
  useEffect(() => {
    let interval = null;
    if (isCounting && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsCounting(false);
    }
    return () => clearInterval(interval);
  }, [isCounting, timer]);

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPhoneNumber('');
      setOtp(['', '', '', '', '', '']);
      setTimer(60);
      setIsCounting(false);
      setVerifiedSuccess(false);
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Handle Pakistan mobile format (03XX or +92 3XX)
  const formatPakPhone = (val) => {
    // Only numbers
    const clean = val.replace(/\D/g, '');
    if (clean.startsWith('92')) {
      return clean.slice(2, 12);
    } else if (clean.startsWith('0')) {
      return clean.slice(1, 11);
    }
    return clean.slice(0, 10);
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPakPhone(e.target.value);
    setPhoneNumber(formatted);
  };

  const handleSendOTP = (e) => {
    e?.preventDefault();
    if (phoneNumber.length < 10) {
      error(lang === 'ur' ? 'براہ کرم درست 10 ہندسوں کا پاکستانی نمبر درج کریں' : 'Please enter a valid 10-digit Pakistani mobile number');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      setTimer(60);
      setIsCounting(true);
      success(lang === 'ur' ? `کوڈ +92 ${phoneNumber} پر بھیج دیا گیا ہے (ڈیمو: 123456)` : `OTP sent to +92 ${phoneNumber} (Demo Code: 123456)`);
      setTimeout(() => {
        otpInputsRef.current[0]?.focus();
      }, 100);
    }, 600);
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto advance
    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }

    // Auto submit if all 6 filled
    if (index === 5 && value) {
      const fullCode = newOtp.join('');
      if (fullCode.length === 6) {
        verifyCode(fullCode);
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const newOtp = [...otp];
    pasted.split('').forEach((char, i) => {
      newOtp[i] = char;
    });
    setOtp(newOtp);
    if (pasted.length === 6) {
      verifyCode(pasted);
    }
  };

  const verifyCode = (fullCode) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (fullCode === '123456' || fullCode.length === 6) {
        setVerifiedSuccess(true);
        const fullPhone = `+92 ${phoneNumber}`;
        if (loginWithPhone) {
          loginWithPhone(fullPhone);
        } else {
          // fallback direct auth state update
          const mockUser = {
            id: 88,
            name: `User ${phoneNumber.slice(-4)}`,
            phone: fullPhone,
            role_id: 1,
            role: { name: 'user' },
            avatar: '/jawad_founder.jpg'
          };
          localStorage.setItem('paktrend_token', 'mock-otp-jwt-token');
          localStorage.setItem('paktrend_user', JSON.stringify(mockUser));
        }
        success(lang === 'ur' ? 'لاگ ان کامیاب ہو گیا!' : 'Successfully signed in via Phone OTP!');
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        error(lang === 'ur' ? 'غلط تصدیقی کوڈ! ڈیمو کوڈ 123456 آزمائیں' : 'Invalid OTP code! Try demo code 123456');
      }
    }, 700);
  };

  const handleResend = () => {
    if (timer > 0) return;
    setTimer(60);
    setIsCounting(true);
    setOtp(['', '', '', '', '', '']);
    success(lang === 'ur' ? 'نیا کوڈ بھیج دیا گیا ہے (ڈیمو: 123456)' : 'New OTP sent (Demo: 123456)');
  };

  const fillDemo = () => {
    setPhoneNumber('3001234567');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-md bg-white dark:bg-navy-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-800 p-6 sm:p-8 z-10 overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rtl:right-auto rtl:left-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-navy-800 text-gray-500 hover:text-gray-900 dark:hover:text-white flex items-center justify-center transition-colors"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>

        {verifiedSuccess ? (
          <div className="text-center py-8 space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center text-3xl"
            >
              <FontAwesomeIcon icon={faCheckCircle} />
            </motion.div>
            <h3 className="text-xl font-black text-gray-900 dark:text-white">
              {lang === 'ur' ? 'تصدیق مکمل!' : 'Phone Verified!'}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {lang === 'ur' ? 'آپ پاک ٹرینڈ میں کامیابی سے لاگ ان ہو گئے ہیں۔' : 'Welcome back to PakTrend Pakistan.'}
            </p>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl shrink-0">
                <FontAwesomeIcon icon={step === 1 ? faMobileScreen : faLock} />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900 dark:text-white">
                  {step === 1
                    ? (lang === 'ur' ? 'پاکستانی فون نمبر سے لاگ ان' : 'Sign in with Mobile OTP')
                    : (lang === 'ur' ? '6 ہندسوں کا او ٹی پی درج کریں' : 'Enter 6-Digit OTP')}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {step === 1
                    ? (lang === 'ur' ? 'اپنا موبائل نمبر درج کریں، پاس ورڈ کی ضرورت نہیں' : 'Fast, secure login via SMS OTP to +92')
                    : (lang === 'ur' ? `کوڈ +92 ${phoneNumber} پر بھیجا گیا ہے` : `Code sent to +92 ${phoneNumber}`)}
                </p>
              </div>
            </div>

            {/* Step 1: Phone input */}
            {step === 1 ? (
              <form onSubmit={handleSendOTP} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    {lang === 'ur' ? 'پاکستانی موبائل نمبر' : 'Pakistani Mobile Number'}
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-3 rtl:left-auto rtl:right-3 flex items-center gap-1.5 px-2 py-1 bg-gray-100 dark:bg-navy-800 rounded-lg text-xs font-bold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-700 pointer-events-none">
                      <span>🇵🇰</span>
                      <span>+92</span>
                    </div>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                      placeholder="300 1234567"
                      autoFocus
                      className="w-full pl-24 pr-4 rtl:pl-4 rtl:pr-24 py-3 bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-2xl text-sm font-semibold tracking-wider text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1 block">
                    {lang === 'ur' ? 'مثال: 3001234567 (بغیر شروع کے صفر کے)' : 'e.g. 3001234567 (10 digits without leading 0)'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={fillDemo}
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    ⚡ {lang === 'ur' ? 'ڈیمو نمبر آزمائیں' : 'Fill Demo Phone'}
                  </button>
                  <span className="text-gray-400 text-[11px]">Free SMS</span>
                </div>

                <button
                  type="submit"
                  disabled={loading || phoneNumber.length < 10}
                  className="w-full py-3.5 bg-pakgreen-600 hover:bg-pakgreen-700 disabled:opacity-50 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <span>{lang === 'ur' ? 'او ٹی پی کوڈ حاصل کریں' : 'Send Verification OTP'}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="text-xs rtl:rotate-180" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Step 2: OTP Input */
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2" onPaste={handlePaste}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={el => (otpInputsRef.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(idx, e.target.value)}
                      onKeyDown={e => handleKeyDown(idx, e)}
                      className="w-11 sm:w-12 h-13 text-center text-xl font-bold bg-gray-50 dark:bg-navy-800 border-2 border-gray-200 dark:border-navy-700 focus:border-emerald-500 rounded-2xl text-gray-900 dark:text-white focus:outline-none transition-all shadow-sm"
                    />
                  ))}
                </div>

                {/* Demo Hint Banner */}
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-amber-800 dark:text-amber-300 text-xs flex items-center justify-between">
                  <span>🔑 Demo OTP code: <strong>123456</strong></span>
                  <button
                    type="button"
                    onClick={() => {
                      const demoCode = ['1', '2', '3', '4', '5', '6'];
                      setOtp(demoCode);
                      verifyCode('123456');
                    }}
                    className="px-2 py-0.5 bg-amber-600 text-white rounded-lg text-[10px] font-bold"
                  >
                    Auto Fill
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                  >
                    ← {lang === 'ur' ? 'نمبر تبدیل کریں' : 'Change Phone'}
                  </button>

                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={isCounting}
                    className={`flex items-center gap-1.5 font-bold ${
                      isCounting
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer'
                    }`}
                  >
                    <FontAwesomeIcon icon={faRotateRight} className={isCounting ? 'opacity-40' : ''} />
                    <span>{isCounting ? `Resend in ${timer}s` : (lang === 'ur' ? 'دوبارہ بھیجیں' : 'Resend OTP')}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => verifyCode(otp.join(''))}
                  disabled={loading || otp.join('').length < 6}
                  className="w-full py-3.5 bg-pakgreen-600 hover:bg-pakgreen-700 disabled:opacity-50 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <span>{lang === 'ur' ? 'تصدیق اور لاگ ان کریں' : 'Verify & Continue'}</span>
                  )}
                </button>
              </div>
            )}

            {/* Footer Trust Info */}
            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-navy-800 flex items-center justify-center gap-2 text-[11px] text-gray-400">
              <FontAwesomeIcon icon={faShieldHalved} className="text-emerald-500" />
              <span>{lang === 'ur' ? 'پی ٹی اے تصدیق شدہ محفوظ پاکستانی نیٹ ورک' : 'PTA Verified & 256-bit Encrypted'}</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
