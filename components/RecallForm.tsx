import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { submitRecallRequest } from '../lib/lead-submission';
import type { Language } from '../lib/translations';

const copy: Record<Language, {
  firstName: string;
  company: string;
  phone: string;
  phoneHint: string;
  wilaya: string;
  chooseWilaya: string;
  priority: string;
  choosePriority: string;
  priorities: string[];
  consent: string;
  privacy: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
}> = {
  fr: {
    firstName: 'Prénom',
    company: 'Entreprise',
    phone: 'Téléphone',
    phoneHint: 'Votre numéro pour être rappelé',
    wilaya: 'Wilaya',
    chooseWilaya: 'Choisir une wilaya',
    priority: 'Votre priorité',
    choosePriority: 'Choisir une priorité',
    priorities: [
      'Créer mes contenus',
      'Gérer Facebook et Instagram',
      'Lancer ou suivre mes publicités Meta',
      'Automatiser les premières réponses avec l’IA',
      'Être conseillé sur la formule',
    ],
    consent: 'J’accepte que mes informations soient utilisées pour répondre à ma demande et qu’iVISION me contacte à ce sujet.',
    privacy: 'Politique de confidentialité',
    submit: 'Demander un rappel',
    sending: 'Envoi en cours…',
    success: 'Votre demande a été transmise. Merci, l’équipe iVISION pourra vous recontacter avec les coordonnées indiquées.',
    error: 'La demande n’a pas pu être confirmée. Réessayez dans un instant ou contactez iVISION directement.',
  },
  en: {
    firstName: 'First name',
    company: 'Company',
    phone: 'Phone',
    phoneHint: 'The number where we can reach you',
    wilaya: 'Wilaya',
    chooseWilaya: 'Choose a wilaya',
    priority: 'Your priority',
    choosePriority: 'Choose a priority',
    priorities: [
      'Create my content',
      'Manage Facebook and Instagram',
      'Launch or manage Meta ads',
      'Automate first replies with AI',
      'Get advice on the right plan',
    ],
    consent: 'I agree that my information may be used to answer my request and that iVISION may contact me about it.',
    privacy: 'Privacy policy',
    submit: 'Request a call',
    sending: 'Sending…',
    success: 'Your request was submitted. Thank you — the iVISION team can contact you using the details provided.',
    error: 'We could not confirm your request. Please try again shortly or contact iVISION directly.',
  },
  ar: {
    firstName: 'الاسم الأول',
    company: 'الشركة',
    phone: 'رقم الهاتف',
    phoneHint: 'الرقم الذي يمكننا التواصل معك عليه',
    wilaya: 'الولاية',
    chooseWilaya: 'اختر الولاية',
    priority: 'أولويتك',
    choosePriority: 'اختر الأولوية',
    priorities: [
      'إنشاء المحتوى',
      'إدارة فيسبوك وإنستغرام',
      'إطلاق إعلانات ميتا أو متابعتها',
      'أتمتة الردود الأولى بالذكاء الاصطناعي',
      'استشارة لاختيار العرض المناسب',
    ],
    consent: 'أوافق على استخدام معلوماتي للرد على طلبي والتواصل معي بخصوصه من طرف iVISION.',
    privacy: 'سياسة الخصوصية',
    submit: 'اطلب مكالمة',
    sending: 'جارٍ الإرسال…',
    success: 'تم إرسال طلبك. شكراً، يمكن لفريق iVISION التواصل معك عبر المعلومات التي قدمتها.',
    error: 'تعذّر تأكيد إرسال الطلب. حاول مجدداً بعد قليل أو تواصل مع iVISION مباشرة.',
  },
};

const wilayas = [
  'Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra', 'Béchar',
  'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret', 'Tizi Ouzou', 'Alger',
  'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda', 'Sidi Bel Abbès', 'Annaba', 'Guelma',
  'Constantine', 'Médéa', 'Mostaganem', 'M’Sila', 'Mascara', 'Ouargla', 'Oran', 'El Bayadh',
  'Illizi', 'Bordj Bou Arréridj', 'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued',
  'Khenchela', 'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent',
  'Ghardaïa', 'Relizane', 'Timimoun', 'Bordj Badji Mokhtar', 'Ouled Djellal', 'Béni Abbès',
  'In Salah', 'In Guezzam', 'Touggourt', 'Djanet', 'El M’Ghair', 'El Meniaa',
];

interface RecallFormProps {
  language: Language;
  onOpenPolicy: () => void;
}

const RecallForm: React.FC<RecallFormProps> = ({ language, onOpenPolicy }) => {
  const t = copy[language];
  const [form, setForm] = useState({
    firstName: '',
    company: '',
    phone: '',
    wilaya: '',
    priority: '',
    privacyConsent: false,
    website: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const update = (field: keyof typeof form, value: string | boolean) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (status === 'error' || status === 'success') setStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.website.trim() || status === 'sending') return;
    if (!form.privacyConsent) return;

    setStatus('sending');
    try {
      await submitRecallRequest({
        firstName: form.firstName.trim(),
        company: form.company.trim(),
        phone: form.phone.trim(),
        wilaya: form.wilaya,
        priority: form.priority,
        privacyConsent: true,
        source: 'homepage_recall_form',
      });
      trackEvent('lead_submit', { source: 'homepage_recall_form', priority: form.priority });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'iv-recall-input';

  return (
    <form className="iv-recall-form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
      <div className="iv-recall-fields">
        <div className="iv-recall-field">
          <label htmlFor="recall-first-name">{t.firstName}</label>
          <input
            id="recall-first-name"
            className={inputClass}
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={100}
            required
            value={form.firstName}
            onChange={(event) => update('firstName', event.target.value)}
          />
        </div>
        <div className="iv-recall-field">
          <label htmlFor="recall-company">{t.company}</label>
          <input
            id="recall-company"
            className={inputClass}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            required
            value={form.company}
            onChange={(event) => update('company', event.target.value)}
          />
        </div>
        <div className="iv-recall-field">
          <label htmlFor="recall-phone">{t.phone}</label>
          <input
            id="recall-phone"
            className={inputClass}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="05 00 00 00 00"
            maxLength={24}
            required
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
            aria-describedby="recall-phone-hint"
          />
          <small id="recall-phone-hint">{t.phoneHint}</small>
        </div>
        <div className="iv-recall-field">
          <label htmlFor="recall-wilaya">{t.wilaya}</label>
          <select
            id="recall-wilaya"
            className={inputClass}
            name="wilaya"
            required
            value={form.wilaya}
            onChange={(event) => update('wilaya', event.target.value)}
          >
            <option value="" disabled>{t.chooseWilaya}</option>
            {wilayas.map((wilaya) => <option key={wilaya} value={wilaya}>{wilaya}</option>)}
          </select>
        </div>
        <div className="iv-recall-field iv-recall-field-wide">
          <label htmlFor="recall-priority">{t.priority}</label>
          <select
            id="recall-priority"
            className={inputClass}
            name="priority"
            required
            value={form.priority}
            onChange={(event) => update('priority', event.target.value)}
          >
            <option value="" disabled>{t.choosePriority}</option>
            {t.priorities.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
          </select>
        </div>
      </div>

      <div className="iv-recall-honeypot" aria-hidden="true">
        <label htmlFor="recall-website">Website</label>
        <input
          id="recall-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => update('website', event.target.value)}
        />
      </div>

      <div className="iv-recall-consent">
        <label htmlFor="recall-consent">
          <input
            id="recall-consent"
            name="privacyConsent"
            type="checkbox"
            required
            checked={form.privacyConsent}
            onChange={(event) => update('privacyConsent', event.target.checked)}
          />
          <span>{t.consent}</span>
        </label>
        <button type="button" onClick={onOpenPolicy}>{t.privacy}</button>
      </div>

      {status === 'success' && (
        <p className="iv-recall-message is-success" role="status" aria-live="polite">
          <Check aria-hidden="true" size={18} strokeWidth={1.8} />
          <span>{t.success}</span>
        </p>
      )}
      {status === 'error' && <p className="iv-recall-message is-error" role="alert" aria-live="assertive">{t.error}</p>}

      <button className="iv-recall-submit" type="submit" disabled={status === 'sending' || !form.privacyConsent}>
        <span>{status === 'sending' ? t.sending : t.submit}</span>
        <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
      </button>
    </form>
  );
};

export default RecallForm;
