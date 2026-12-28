import { useAppDispatch } from '@components/common/context/app.js';
import { Image } from '@components/common/Image.js';
import { toast } from '@components/common/ui/Sonner.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { Modal } from '../../components/imara/Modal.js';

/**
 * Profile: the customer's interests as photo tiles, and the dialog to choose
 * them. Saving replaces the whole list and shows it at once; the page's data
 * then reloads in the background so "Find your next favorite" follows.
 */
interface Interest {
  code: string;
  name: string;
  group: string;
  image?: string | null;
}

const TABS = [
  { key: 'all', title: 'All' },
  { key: 'occasion', title: 'Occasions' },
  { key: 'fabric', title: 'Fabrics' },
  { key: 'length', title: 'Lengths' }
];

function Picker({
  all,
  chosen,
  onClose,
  onSaved
}: {
  all: Interest[];
  chosen: string[];
  onClose: () => void;
  onSaved: (codes: string[]) => void;
}) {
  const [tab, setTab] = useState('all');
  const [codes, setCodes] = useState<string[]>(chosen);
  const [busy, setBusy] = useState(false);
  const changed = codes.length !== chosen.length || codes.some((c) => !chosen.includes(c));
  const toggle = (code: string) =>
    setCodes((list) => (list.includes(code) ? list.filter((c) => c !== code) : [...list, code]));

  const save = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/customers/me/interests', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ codes })
      });
      if (!res.ok) throw new Error(String(res.status));
      toast.success(_('Your interests have been saved'));
      onSaved(codes);
    } catch {
      toast.error(_('Something went wrong. Please try again.'));
      setBusy(false);
    }
  };

  return (
    <Modal title={_('Select your interests')} onClose={onClose}>
      <div className="imara-tabs" role="group" aria-label={_('Interests')}>
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`imara-tabs__tab${tab === t.key ? ' is-active' : ''}`}
            aria-pressed={tab === t.key}
            onClick={() => setTab(t.key)}
          >
            {_(t.title)}
          </button>
        ))}
      </div>
      <ul className="imara-pick">
        {all
          .filter((i) => tab === 'all' || i.group === tab)
          .map((i) => (
            <li key={i.code}>
              <label className="imara-pick__row">
                <span className="imara-pick__photo">
                  {i.image && <Image src={i.image} alt="" width={112} height={112} sizes="56px" />}
                </span>
                <span className="imara-pick__name">{_(i.name)}</span>
                <input type="checkbox" checked={codes.includes(i.code)} onChange={() => toggle(i.code)} />
              </label>
            </li>
          ))}
      </ul>
      <div className="imara-modal__foot">
        <button type="button" className="imara-round imara-round--line" onClick={onClose}>
          {_('Cancel')}
        </button>
        <button type="button" className="imara-round" onClick={save} disabled={!changed || busy}>
          {_('Save')}
        </button>
      </div>
    </Modal>
  );
}

export default function Interests({
  allInterests = [],
  me
}: {
  allInterests?: Interest[];
  me?: { interests?: Interest[] } | null;
}) {
  const [open, setOpen] = useState(false);
  const { fetchPageData } = useAppDispatch() as { fetchPageData: (url: string) => Promise<void> };
  /* What was just saved here, until the next page load. */
  const [saved, setSaved] = useState<string[] | null>(null);
  const mine = saved ? allInterests.filter((i) => saved.includes(i.code)) : me?.interests || [];

  const onSaved = (codes: string[]) => {
    setSaved(codes);
    setOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set('ajax', 'true');
    /* If this fails the choice is still saved; only the suggestions stay as they were. */
    fetchPageData(url.toString()).catch(() => undefined);
  };
  return (
    <section className="imara-card" id="interests">
      <div className="imara-card__head">
        <h2 className="imara-card__title">{_('Interests')}</h2>
        {mine.length > 0 && (
          <button type="button" className="imara-card__link" onClick={() => setOpen(true)}>
            {_('Edit')}
          </button>
        )}
      </div>
      <p className="imara-card__lede">
        {_('Tell us what you like to wear and we will suggest pieces to match.')}
      </p>
      <ul className="imara-interests">
        {mine.map((i) => (
          <li key={i.code} className="imara-interest">
            <span className="imara-interest__photo">
              {i.image && <Image src={i.image} alt="" width={320} height={400} sizes="160px" />}
            </span>
            <span className="imara-interest__name">{_(i.name)}</span>
          </li>
        ))}
        <li>
          <button type="button" className="imara-interest imara-interest--add" onClick={() => setOpen(true)}>
            <span className="imara-interest__photo">
              <Plus aria-hidden="true" />
            </span>
            <span className="imara-interest__name">{_('Add interests')}</span>
          </button>
        </li>
      </ul>
      {open && (
        <Picker
          all={allInterests}
          chosen={mine.map((i) => i.code)}
          onClose={() => setOpen(false)}
          onSaved={onSaved}
        />
      )}
    </section>
  );
}

export const layout = {
  areaId: 'accountPageContent',
  sortOrder: 5
};

export const query = `
  query Query {
    allInterests: interests {
      code
      name
      group
      image
    }
    me: currentCustomer {
      interests {
        code
        name
        group
        image
      }
    }
  }
`;
