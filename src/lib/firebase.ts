import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { BookingEnquiryInput, BookingEnquiryRecord } from '@/types';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Check if actual configuration is supplied
export const isFirebaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'YOUR_API_KEY'
);

const app = isFirebaseConfigured
  ? getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
  : null;

export const db = app ? getFirestore(app) : null;

export interface EnquirySubmissionResult {
  success: boolean;
  id?: string;
  isDemo?: boolean;
  error?: string;
}

export async function submitBookingEnquiry(input: BookingEnquiryInput): Promise<EnquirySubmissionResult> {
  // Client-side pre-validation matching firestore.rules
  if (!input.name || input.name.length < 2 || input.name.length > 80) {
    return { success: false, error: 'Name must be between 2 and 80 characters.' };
  }

  const phoneRegex = /^[+()0-9 -]+$/;
  if (!input.phone || input.phone.length < 8 || input.phone.length > 32 || !phoneRegex.test(input.phone)) {
    return { success: false, error: 'Please enter a valid phone number (8-32 digits, +, -, ()).' };
  }

  const dateRegex = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
  if (!input.checkIn || !dateRegex.test(input.checkIn)) {
    return { success: false, error: 'Check-in must be a valid date in YYYY-MM-DD format.' };
  }
  if (!input.checkOut || !dateRegex.test(input.checkOut)) {
    return { success: false, error: 'Check-out must be a valid date in YYYY-MM-DD format.' };
  }
  if (input.checkOut <= input.checkIn) {
    return { success: false, error: 'Check-out date must be after check-in date.' };
  }

  const guests = Number(input.guests);
  if (!guests || guests < 1 || guests > 30) {
    return { success: false, error: 'Guest count must be between 1 and 30.' };
  }

  const message = input.message || '';
  if (message.length > 1200) {
    return { success: false, error: 'Message cannot exceed 1200 characters.' };
  }

  // Exactly matching the write-only Firestore schema
  const payload: BookingEnquiryRecord = {
    name: input.name.trim(),
    phone: input.phone.trim(),
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guests: guests,
    message: input.villaName ? `[${input.villaName}] ${message}`.trim() : message,
    source: 'website',
    status: 'new',
  };

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, 'enquiries'), {
        ...payload,
        createdAt: serverTimestamp(),
      });
      return { success: true, id: docRef.id, isDemo: false };
    } catch (err: any) {
      console.error('Firestore submission error:', err);
      return { success: false, error: err.message || 'Failed to submit enquiry to Firestore.' };
    }
  }

  // Graceful Offline / Demo Simulation
  await new Promise((res) => setTimeout(res, 850));
  const demoId = 'gw-demo-' + Math.random().toString(36).substring(2, 9);
  if (typeof window !== 'undefined') {
    const existing = JSON.parse(localStorage.getItem('gw_local_enquiries') || '[]');
    existing.unshift({ ...payload, id: demoId, createdAt: new Date().toISOString() });
    localStorage.setItem('gw_local_enquiries', JSON.stringify(existing));
  }
  return { success: true, id: demoId, isDemo: true };
}
