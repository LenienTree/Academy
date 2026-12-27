import type { PaymentOption } from '@/lib/register/pricing';

/** Stored value, then the label shown in the form. */
export const APPLICANT_ROLES: Record<string, string> = {
  Student: 'Student',
  Graduate: 'Recent Graduate',
  'Working Professional': 'Working Professional',
  'Aspiring Founder': 'Aspiring Founder',
};

export interface CheckoutInput {
  course_slug: string;
  batch_id: string;
  full_name: string;
  email: string;
  phone: string;
  college: string;
  applicant_role: string;
  city_state: string;
  coupon_code: string;
  payment_option: PaymentOption;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutInput, string>>;

/** Swaps curly quotes, accents and the like for plain characters, and drops invisible ones. */
function toPlainText(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]|\p{Cf}/gu, '')
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Cashfree refuses orders whose details contain anything else. */
const PLAIN_TEXT = /^[\x20-\x7E]*$/;
const PLAIN_TEXT_ERROR = 'Please type this in English letters.';

/** Returns a 10-digit Indian mobile number, or +countrycode for others. */
export function normalizePhone(raw: string): string | null {
  const compact = raw.replace(/[\s\-()]/g, '');
  const indian = compact.replace(/^(\+?91|0)(?=\d{10}$)/, '');
  if (/^[6-9]\d{9}$/.test(indian)) return indian;
  if (/^\+(?!91)[1-9]\d{7,14}$/.test(compact)) return compact;
  return null;
}

/** Runs in the browser for quick feedback and again on the server, which is the one that counts. */
export function validateCheckout(body: Record<string, unknown>): {
  values: CheckoutInput;
  errors: CheckoutErrors;
} {
  const text = (key: keyof CheckoutInput) =>
    typeof body[key] === 'string' ? toPlainText(body[key] as string) : '';

  const phone = normalizePhone(text('phone'));
  const role = text('applicant_role');
  const values: CheckoutInput = {
    course_slug: text('course_slug'),
    batch_id: text('batch_id'),
    full_name: text('full_name'),
    email: text('email').toLowerCase(),
    phone: phone ?? '',
    college: text('college'),
    applicant_role: Object.hasOwn(APPLICANT_ROLES, role) ? role : 'Student',
    city_state: text('city_state').slice(0, 120),
    coupon_code: text('coupon_code').toUpperCase(),
    payment_option: body.payment_option === 'full' ? 'full' : 'preregister',
  };

  const errors: CheckoutErrors = {};
  if (values.full_name.length < 2 || values.full_name.length > 100) {
    errors.full_name = 'Enter your full name.';
  } else if (!PLAIN_TEXT.test(values.full_name)) {
    errors.full_name = PLAIN_TEXT_ERROR;
  }
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    !PLAIN_TEXT.test(values.email) ||
    values.email.length > 100
  ) {
    errors.email = 'Enter a valid email address.';
  }
  if (!phone) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }
  if (values.college.length < 2 || values.college.length > 200) {
    errors.college = 'Enter your college or organization name.';
  } else if (!PLAIN_TEXT.test(values.college)) {
    errors.college = PLAIN_TEXT_ERROR;
  }
  if (!PLAIN_TEXT.test(values.city_state)) {
    errors.city_state = PLAIN_TEXT_ERROR;
  }
  if (body.payment_option !== 'full' && body.payment_option !== 'preregister') {
    errors.payment_option = 'Choose how you want to pay.';
  }
  return { values, errors };
}
