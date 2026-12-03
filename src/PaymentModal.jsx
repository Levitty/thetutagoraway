import React, { useState, useEffect } from 'react';
import { initiatePaystackPayment } from './paystack';
import { supabase } from './supabase';
import { sendEmail } from './email.js';

// Lottie Animation Component
const Lottie = ({ src, width = 100, height = 100, loop = true }) => {
  useEffect(() => {
    if (!document.querySelector('script[src*="lottie-player"]')) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
      document.body.appendChild(script);
    }
  }, []);

  return (
    <lottie-player
      src={src}
      background="transparent"
      speed="1"
      style={{ width, height }}
      loop={loop}
      autoplay
    />
  );
};

// Payment Status Component
const PaymentStatus = ({ status, message }) => {
  const statusConfig = {
    pending: {
      animation: 'https://assets8.lottiefiles.com/packages/lf20_4XmSkB.json',
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
    processing: {
      animation: 'https://assets8.lottiefiles.com/packages/lf20_4XmSkB.json',
      color: 'text-violet-500',
      bg: 'bg-slate-100'
    },
    success: {
      animation: 'https://assets2.lottiefiles.com/packages/lf20_jbrw3hcz.json',
      color: 'text-emerald-700',
      bg: 'bg-emerald-100',
      loop: false
    },
    // Paid at Paystack but not yet confirmed by our server: calm, not a spinner.
    error: {
      animation: null,
      icon: <svg className="w-12 h-12 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="9" strokeWidth={2} /><path strokeLinecap="round" strokeWidth={2} d="M12 7v5l3 2" /></svg>,
      color: 'text-amber-700',
      bg: 'bg-amber-50'
    },
    failed: {
      animation: null,
      icon: <svg className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>,
      color: 'text-red-600',
      bg: 'bg-red-50'
    },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <div className={`p-6 rounded-xl ${config.bg} text-center`}>
      <div className="flex justify-center mb-2">
        {config.animation ? (
          <Lottie src={config.animation} width={80} height={80} loop={config.loop !== false} />
        ) : config.icon}
      </div>
      <div className={`font-medium ${config.color}`}>{message}</div>
    </div>
  );
};

// Main Payment Modal — Paystack Only
export const PaymentModal = ({ booking, tutor, user, onClose, onSuccess }) => {
  const [step, setStep] = useState('confirm'); // confirm, processing, status
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentStatus, setPaymentStatus] = useState(null);

  // Lessons are 30 minutes or an hour; the price scales with the hourly rate.
  const minutes = Number(booking?.duration_minutes) || 60;
  // The price the lesson was booked at (bookings.price, set by the database when the booking was made), which is
  // what verify-payment checks; the tutor's rate only for a booking made before that column existed.
  // Only the booked price is charged: the server confirms nothing else, so a guessed amount took money it could not apply.
  const amount = Number(booking?.price) > 0 ? Math.round(Number(booking.price)) : 0;
  const lengthLabel = minutes === 60 ? '1 hour' : `${minutes} minutes`;
  const currency = tutor.currency || 'KSh';
  const userEmail = user?.email || booking?.profiles?.email || '';

  // The browser never writes a payment or confirms a booking itself: verify-payment does both, on the server.

  // Handle Paystack payment
  const handlePaystackPayment = async () => {
    // No price, no payment (3 Dec 2026): the server confirms only a lesson priced from the tutor's rate, so a payment
    // for an unpriced tutor was taken and the booking never confirmed.
    if (!(Number(booking?.price) > 0)) {
      setError('This tutor has not set a price yet, so the lesson cannot be paid for. Please choose another tutor or try later.');
      return;
    }
    setLoading(true);
    setError('');
    setStep('processing');

    // A fresh reference for every attempt: Paystack rejects a reused one, so
    // "Try again" after cancelling used to fail.
    const reference = `TUT-${booking.id?.slice(0, 8) || 'x'}-${Date.now().toString(36)}`;

    const result = await initiatePaystackPayment({
      email: userEmail,
      amount: amount,
      reference: reference,
      metadata: {
        booking_id: booking.id,
        tutor_id: tutor.id,
        subject: tutor.subject,
      },
      onSuccess: async (response) => {
        setStep('status');
        setPaymentStatus({ status: 'processing', message: 'Confirming your payment…' });

        // Verify server-side before trusting the browser's "success". The
        // verify-payment edge function asks Paystack directly and records the
        // payment with the service role. If it's unreachable (e.g. not deployed
        // yet), fall back to client recording so live payments don't break
        // during rollout — but a genuine "not verified" is treated as failure.
        // A payment is confirmed ONLY by the server (verify-payment checks the
        // Paystack reference + amount with the service role and marks the
        // booking). The browser never self-confirms — if the function is
        // unreachable the money is still safe with Paystack to reconcile.
        let confirmed = false;
        let refusal = '';
        try {
          const { data, error } = await supabase.functions.invoke('verify-payment', {
            body: { reference: response.reference, booking_id: booking.id },
          });
          confirmed = !error && data?.verified === true;
          if (error) { try { refusal = (await error.context?.json?.())?.error || ''; } catch { /* no body */ } }
        } catch (e) {
          console.warn('verify-payment unreachable:', e);
          confirmed = false;
        }

        // Another family paid for this time with this tutor first: the lesson cannot happen, the money is kept.
        if (!confirmed && refusal === 'slot was taken') {
          setPaymentStatus({ status: 'error', message: `This time was just taken by another family, so the lesson was not booked. Your payment is safe and will be refunded. WhatsApp us on 0759 240 692 quoting reference ${response.reference}, or pick another time.` });
          setError('This time was just taken.');
          return;
        }

        if (!confirmed) {
          setPaymentStatus({ status: 'error', message: `Payment received. We’re confirming your booking. It usually takes a minute; you’ll see it on your dashboard. If it hasn’t appeared in 10 minutes, WhatsApp us on 0759 240 692 quoting reference ${response.reference}.` });
          setError('Awaiting payment confirmation.');
          return;
        }

        setPaymentStatus({ status: 'success', message: 'Payment successful!' });

        // Send booking confirmation emails to both student and tutor
        const lessonDateFormatted = new Date(booking.lesson_date).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const studentName = user?.user_metadata?.full_name || 'Student';
        const tutorName = tutor.profiles?.full_name || 'Tutor';
        const tutorSubject = (tutor.subjects || [tutor.subject]).join(', ') || 'Lesson';
        try {
          // Email to student
          if (userEmail) {
            await sendEmail('booking-confirmation', userEmail, {
              studentName: studentName,
              tutorName: tutorName,
              subject: tutorSubject,
              date: lessonDateFormatted,
              time: booking.lesson_time || booking.start_time || '',
              price: `KSh ${amount?.toLocaleString() || tutor.hourly_rate?.toLocaleString() || '1,000'}`,
              length: lengthLabel,
            });
          }
          // Email to tutor
          if (tutor.profiles?.email) {
            await sendEmail('booking-confirmation', tutor.profiles.email, {
              studentName: tutorName,
              tutorName: studentName,
              subject: tutorSubject,
              date: lessonDateFormatted,
              time: booking.lesson_time || booking.start_time || '',
              price: `KSh ${amount?.toLocaleString() || tutor.hourly_rate?.toLocaleString() || '1,000'}`,
              length: lengthLabel,
            });
          }
        } catch (emailErr) {
          console.error('Email notification failed (booking still confirmed):', emailErr);
        }

        setTimeout(() => onSuccess && onSuccess(), 2000);
      },
      onClose: () => {
        setLoading(false);
        setStep('confirm');
        setError('Payment was cancelled. You can try again.');
      },
    });

    if (!result.success) {
      setError(result.error || 'Failed to initialize payment');
      setLoading(false);
      setStep('confirm');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-white border border-slate-200 shadow-sm p-5 text-slate-900">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-bold">Complete Payment</h2>
              <p className="text-slate-500 text-sm mt-1">{tutor.subject || 'Tutoring'} Lesson</p>
            </div>
            <button onClick={() => onClose(step === 'status' && paymentStatus?.status === 'error' ? { keep: true } : undefined)} aria-label="Close" className="text-slate-500 hover:text-slate-900 text-xl w-9 h-9 rounded-lg hover:bg-slate-100">&#10005;</button>
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold tracking-tight">{currency} {amount.toLocaleString()}</span>
            <span className="text-slate-500">for {lengthLabel}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Step: Confirm & Pay */}
          {step === 'confirm' && (
            <div className="space-y-4">
              {/* Lesson Summary */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                <h3 className="font-semibold text-slate-900 text-sm">Lesson Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Tutor</span>
                    <span className="text-slate-900 font-medium">{tutor.profiles?.full_name || 'Tutor'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Subject</span>
                    <span className="text-slate-900 font-medium">{tutor.subject || 'General'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date</span>
                    <span className="text-slate-900 font-medium">{booking.lesson_date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Length</span>
                    <span className="text-slate-900 font-medium">{lengthLabel}</span>
                  </div>
                  {booking.lesson_time && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Time</span>
                      <span className="text-slate-900 font-medium">{booking.lesson_time}</span>
                    </div>
                  )}
                  <div className="border-t border-slate-200 pt-2 flex justify-between">
                    <span className="text-slate-700 font-semibold">Total</span>
                    <span className="text-violet-500 font-bold">{currency} {amount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Payment method info */}
              <div className="flex items-center gap-3 p-3 bg-slate-100 rounded-xl">
                <div className="w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <rect x="2" y="5" width="20" height="14" rx="2"/>
                    <line x1="2" y1="10" x2="22" y2="10"/>
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-slate-900 text-sm">Pay with M-Pesa or card</div>
                  <div className="text-xs text-slate-500">M-Pesa, Visa or Mastercard, through Paystack</div>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl">{error}</div>
              )}
              {!(amount > 0) && !error && (
                <div className="p-3 bg-amber-50 text-amber-800 text-sm rounded-xl">This lesson has no price yet, so it cannot be paid for. Please choose another tutor or try later.</div>
              )}

              <button
                onClick={handlePaystackPayment}
                disabled={loading || !(amount > 0)}
                className="w-full py-4 bg-amber-400 text-slate-900 font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-300 transition-colors"
              >
                {loading ? 'Processing...' : `Pay ${currency} ${amount.toLocaleString()}`}
              </button>

              {/* Paystack Badge */}
              <div className="flex items-center justify-center gap-2 pt-1">
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-xs text-slate-400">Secured by</span>
                <span className="text-xs font-semibold text-violet-500">Paystack</span>
              </div>
            </div>
          )}

          {/* Step: Processing */}
          {step === 'processing' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Processing payment</h3>
                <p className="text-slate-500 text-sm mt-1">Complete the payment in the Paystack window...</p>
              </div>
              <p className="text-xs text-slate-400">Do not close this window</p>
            </div>
          )}

          {/* Step: Status */}
          {step === 'status' && paymentStatus && (
            <div className="py-6 space-y-4">
              <PaymentStatus status={paymentStatus.status} message={paymentStatus.message} />

              {paymentStatus.status === 'failed' && (
                <button
                  onClick={() => { setStep('confirm'); setError(''); }}
                  className="w-full py-3 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200"
                >
                  Try Again
                </button>
              )}

              {paymentStatus.status === 'error' && (
                <button onClick={() => onClose({ keep: true })}
                  className="w-full py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800">
                  Go to my dashboard
                </button>
              )}

              {paymentStatus.status === 'success' && (
                <div className="text-center text-sm text-slate-500">
                  Redirecting to your dashboard...
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 bg-slate-50 border-t border-slate-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Lesson with {tutor.profiles?.full_name || 'Tutor'}</span>
            <span className="text-slate-900 font-medium">{booking.lesson_date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
