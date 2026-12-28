import Area from '@components/common/Area.js';
import { toast } from '@components/common/ui/Sonner.js';
import { useCustomer, useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { MyAddresses } from '@components/frontStore/customer/MyAddresses.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { KeyRound, MapPin, UserRound } from 'lucide-react';
import React, { useEffect, useState } from 'react';

/**
 * Account settings: details, password and delivery addresses, one panel at a
 * time. The open panel is in the address (#password), so it can be linked to.
 * Save buttons stay off until something changed.
 */
const PANELS = [
  { key: 'details', title: 'Account details', Icon: UserRound },
  { key: 'password', title: 'Password', Icon: KeyRound },
  { key: 'addresses', title: 'Delivery addresses', Icon: MapPin }
];

function Field({ label, hint, ...input }: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="imara-field">
      <span className="imara-field__label">{label}</span>
      <input className="imara-field__input" required {...input} />
      {hint && <span className="imara-field__hint">{hint}</span>}
    </label>
  );
}

function Details() {
  const { customer } = useCustomer() as { customer?: any };
  const { updateProfile } = useCustomerDispatch() as any;
  const [name, setName] = useState<string>(customer?.fullName || '');
  const [email, setEmail] = useState<string>(customer?.email || '');
  const [busy, setBusy] = useState(false);
  const changed = name.trim() !== (customer?.fullName || '') || email.trim() !== (customer?.email || '');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      await updateProfile({ full_name: name.trim(), email: email.trim() });
      toast.success(_('Your profile has been updated'));
    } catch (err: any) {
      toast.error(_(err?.message || 'Something went wrong. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="imara-form" onSubmit={submit}>
      <Field label={_('Full Name')} name="full_name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <Field
        label={_('Email')}
        name="email"
        type="email"
        autoComplete="email"
        dir="ltr"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        hint={_('You sign in with this address.')}
      />
      <button type="submit" className="imara-round" disabled={!changed || !name.trim() || busy}>
        {_('Save')}
      </button>
    </form>
  );
}

const EMPTY = { current: '', next: '', again: '' };

function Password() {
  const [v, setV] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [key]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (v.next !== v.again) {
      toast.error(_('The two new passwords do not match'));
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/customers/me/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ current_password: v.current, new_password: v.next })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message);
      setV(EMPTY);
      toast.success(_('Your password has been changed'));
    } catch (err: any) {
      toast.error(_(err?.message || 'Something went wrong. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="imara-form" onSubmit={submit}>
      <Field label={_('Current password')} type="password" autoComplete="current-password" value={v.current} onChange={set('current')} />
      <Field
        label={_('New password')}
        type="password"
        autoComplete="new-password"
        minLength={6}
        value={v.next}
        onChange={set('next')}
        hint={_('At least 6 characters.')}
      />
      <Field label={_('New password again')} type="password" autoComplete="new-password" minLength={6} value={v.again} onChange={set('again')} />
      <button type="submit" className="imara-round" disabled={!v.current || !v.next || !v.again || busy}>
        {_('Save')}
      </button>
    </form>
  );
}

export default function SettingsPanels() {
  const [panel, setPanel] = useState('details');
  useEffect(() => {
    const read = () => {
      const key = window.location.hash.slice(1);
      setPanel(PANELS.some((p) => p.key === key) ? key : 'details');
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const open = (key: string) => {
    window.history.replaceState(window.history.state, '', `#${key}`);
    setPanel(key);
  };
  const current = PANELS.find((p) => p.key === panel) || PANELS[0];

  return (
    <section className="imara-card">
      <div className="imara-tabs" role="group" aria-label={_('Account settings')}>
        {PANELS.map(({ key, title, Icon }) => (
          <button
            key={key}
            type="button"
            className={`imara-tabs__tab${panel === key ? ' is-active' : ''}`}
            aria-pressed={panel === key}
            onClick={() => open(key)}
          >
            <Icon aria-hidden="true" />
            {_(title)}
          </button>
        ))}
      </div>
      <h2 className="imara-card__title imara-settings__title">{_(current.title)}</h2>
      {panel === 'details' && <Details />}
      {panel === 'password' && <Password />}
      {panel === 'addresses' && (
        <>
          <MyAddresses />
          <Area id="accountPageAddressBook" noOuter />
        </>
      )}
    </section>
  );
}

export const layout = {
  areaId: 'accountPageContent',
  sortOrder: 10
};
