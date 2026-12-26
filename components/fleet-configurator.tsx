'use client';

import { useMemo, useRef, useState, type FormEvent } from 'react';
import { environmentIds, optionIds, pricing, calculateEstimate, formatPrice, type EnvironmentId, type OptionId } from '@/data/pricing';
import { productIds, products, type ProductId } from '@/data/products';
import { validateFleetInput, type Contact } from '@/lib/config';
import { RobotIllustration } from '@/components/robots';

type Props = {
  initialModels: ProductId[];
  initialEnvironment: EnvironmentId | '';
  initialOptions: OptionId[];
};

const emptyContact: Contact = { name: '', email: '', company: '', message: '' };

export function FleetConfigurator({ initialModels, initialEnvironment, initialOptions }: Props) {
  const [selected, setSelected] = useState<ProductId[]>(initialModels);
  const [quantities, setQuantities] = useState<Record<ProductId, string>>({ h1: '1', r1: '1', air: '1' });
  const [environment, setEnvironment] = useState<EnvironmentId | ''>(initialEnvironment);
  const [options, setOptions] = useState<OptionId[]>(initialOptions);
  const [contact, setContact] = useState<Contact>(emptyContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');
  const [exportText, setExportText] = useState('');
  const errorSummary = useRef<HTMLDivElement>(null);
  const recapRef = useRef<HTMLTextAreaElement>(null);

  const input = { selected, quantities, environment, options, contact };
  const estimate = useMemo(() => {
    const validQuantities = Object.fromEntries(productIds.map((id) => [id, Number(quantities[id]) || 0]));
    try {
      return calculateEstimate({
        quantities: validQuantities,
        environment: environment || 'entrepot',
        options
      });
    } catch {
      return { lines: [], totalRobots: 0, total: 0 };
    }
  }, [quantities, environment, options]);

  function clearError(key: string) {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setStatus('');
  }

  function toggleModel(id: ProductId) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    clearError('models');
    clearError('quantity-' + id);
  }

  function validate() {
    const nextErrors = validateFleetInput(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('');
      setExportText('');
      window.requestAnimationFrame(() => errorSummary.current?.focus());
      return false;
    }
    return true;
  }

  function buildExport() {
    if (!validate()) return null;
    const activeEnvironment = environment as EnvironmentId;
    const lines = [
      'ROBOSTRAL — CONFIGURATION FICTIVE DE DÉMONSTRATION',
      'Ce document n’est ni un devis ni une offre commerciale. Aucune donnée n’a été transmise.',
      '',
      'MODÈLES',
      ...selected.map((id) => '- ' + products[id].name + ' : ' + quantities[id] + ' × ' + formatPrice(pricing.models[id].price) + ' fictifs'),
      '',
      'ENVIRONNEMENT',
      pricing.environments[activeEnvironment].label,
      '',
      'OPTIONS',
      options.length ? options.map((id) => '- ' + pricing.options[id].label).join('\n') : 'Aucune',
      '',
      'ESTIMATION FICTIVE',
      ...estimate.lines.map((line) => '- ' + line.label + ' — ' + line.detail + ' : ' + formatPrice(line.amount)),
      'TOTAL FICTIF : ' + formatPrice(estimate.total),
      '',
      'CONTACT POUR EXPORT LOCAL',
      'Nom : ' + contact.name.trim(),
      'E-mail : ' + contact.email.trim(),
      'Organisation : ' + contact.company.trim(),
      'Message : ' + (contact.message.trim() || 'Aucun'),
      '',
      'Concept fictif. H1, R1, Air, leurs caractéristiques, prix et disponibilités sont imaginaires. Robostral Navigate est un modèle Mistral réel. Ce site n’est pas une offre commerciale officielle.'
    ];
    return lines.join('\n');
  }

  async function copyConfiguration() {
    const text = buildExport();
    if (!text) return;
    setExportText(text);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        textarea.remove();
        if (!copied) throw new Error('Copie indisponible');
      }
      setStatus('Configuration copiée. Aucune donnée n’a été envoyée.');
    } catch {
      setStatus('Copie automatique impossible. Le récapitulatif est affiché ci-dessous : sélectionnez le texte pour le copier manuellement.');
      window.requestAnimationFrame(() => recapRef.current?.focus());
    }
  }

  function downloadConfiguration() {
    const text = buildExport();
    if (!text) return;
    setExportText(text);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'robostral-configuration-fictive.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus('Rapport texte téléchargé. Aucune donnée n’a été envoyée.');
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (validate()) {
      const text = buildExport();
      if (text) {
        setExportText(text);
        setStatus('Configuration valide. Utilisez Copier ou Télécharger ; aucun formulaire n’est transmis.');
      }
    }
  }

  const errorEntries = Object.entries(errors);
  const fieldError = (key: string) => errors[key] ? <p id={key + '-error'} className="mt-2 text-sm text-error">{errors[key]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="grid items-start gap-8 xl:grid-cols-12">
      <div className="space-y-8 xl:col-span-7">
        {errorEntries.length > 0 && <div ref={errorSummary} tabIndex={-1} role="alert" className="border-2 border-error bg-night p-5 focus-visible:outline-accent"><h2 className="font-display text-xl font-bold text-error">Corrigez les champs indiqués</h2><ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-paper">{errorEntries.map(([key, message]) => <li key={key}>{message}</li>)}</ul></div>}

        <fieldset className="border border-line bg-surface p-5 sm:p-6">
          <legend className="px-2 font-mono text-xs font-bold uppercase tracking-widest text-accent">01 / Modèles et quantités</legend>
          <p className="mb-5 text-sm leading-relaxed text-muted">Composez une flotte fictive. Les prix sont centralisés dans <code>data/pricing.ts</code>.</p>
          {fieldError('models')}
          <div className="space-y-4">{productIds.map((id) => {
            const checked = selected.includes(id);
            const errorKey = 'quantity-' + id;
            return <div key={id} className={'border p-4 ' + (checked ? 'border-accent bg-elevated' : 'border-subtle bg-night')}>
              <div className="flex flex-col gap-4 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
                <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 text-paper"><input type="checkbox" checked={checked} onChange={() => toggleModel(id)} className="h-5 w-5 accent-[#FFD21F]" /><span><span className="block font-display font-bold">{products[id].name}</span><span className="mt-1 block text-xs text-muted">{products[id].role} — {formatPrice(pricing.models[id].price)} fictifs / unité</span></span></label>
                <div className="flex items-center gap-3"><label htmlFor={'quantity-' + id} className="font-mono text-xs text-muted">Quantité</label><input id={'quantity-' + id} type="number" min="1" max="20" step="1" inputMode="numeric" disabled={!checked} required={checked} value={quantities[id]} onChange={(event) => { setQuantities((current) => ({ ...current, [id]: event.target.value })); clearError(errorKey); }} aria-invalid={Boolean(errors[errorKey])} aria-describedby={errors[errorKey] ? errorKey + '-error' : undefined} className="field w-24" /></div>
              </div>
              {fieldError(errorKey)}
            </div>;
          })}</div>
        </fieldset>

        <div className="border border-line bg-surface p-5 sm:p-6">
          <label htmlFor="fleet-environment" className="font-mono text-xs font-bold uppercase tracking-widest text-accent">02 / Environnement</label>
          <select id="fleet-environment" className="field mt-4" value={environment} required onChange={(event) => { setEnvironment(event.target.value as EnvironmentId | ''); clearError('environment'); }} aria-invalid={Boolean(errors.environment)} aria-describedby={errors.environment ? 'environment-error' : undefined}>
            <option value="">Sélectionner un environnement…</option>
            {environmentIds.map((id) => <option key={id} value={id}>{pricing.environments[id].label} — adaptation {formatPrice(pricing.environments[id].fee)} fictifs</option>)}
          </select>
          {fieldError('environment')}
        </div>

        <fieldset className="border border-line bg-surface p-5 sm:p-6">
          <legend className="px-2 font-mono text-xs font-bold uppercase tracking-widest text-accent">03 / Options fictives</legend>
          <div className="mt-2 space-y-3">{optionIds.map((id) => <label key={id} className="flex min-h-11 cursor-pointer items-start gap-3 border border-subtle bg-night p-4 text-sm text-paper"><input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#FFD21F]" checked={options.includes(id)} onChange={() => setOptions((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])} /><span><span className="block font-bold">{pricing.options[id].label}</span><span className="mt-1 block text-xs leading-relaxed text-muted">{formatPrice(pricing.options[id].price)} fictifs — {pricing.options[id].basis === 'robot' ? 'par robot' : 'par flotte'}</span></span></label>)}</div>
          {fieldError('options')}
        </fieldset>

        <fieldset className="border border-line bg-surface p-5 sm:p-6">
          <legend className="px-2 font-mono text-xs font-bold uppercase tracking-widest text-accent">04 / Coordonnées pour l’export</legend>
          <p className="mb-5 text-sm leading-relaxed text-muted">Ces champs sont validés et inclus dans votre fichier local. Ils ne sont ni envoyés ni enregistrés.</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="contact-name" className="field-label">Nom *</label><input id="contact-name" autoComplete="name" className="field" value={contact.name} onChange={(event) => { setContact({ ...contact, name: event.target.value }); clearError('name'); }} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{fieldError('name')}</div>
            <div><label htmlFor="contact-email" className="field-label">E-mail *</label><input id="contact-email" type="email" autoComplete="email" className="field" value={contact.email} onChange={(event) => { setContact({ ...contact, email: event.target.value }); clearError('email'); }} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{fieldError('email')}</div>
          </div>
          <div className="mt-5"><label htmlFor="contact-company" className="field-label">Société ou organisation *</label><input id="contact-company" autoComplete="organization" className="field" value={contact.company} onChange={(event) => { setContact({ ...contact, company: event.target.value }); clearError('company'); }} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? 'company-error' : undefined} />{fieldError('company')}</div>
          <div className="mt-5"><div className="flex justify-between gap-3"><label htmlFor="contact-message" className="field-label">Contexte de la mission (facultatif)</label><span className="font-mono text-[10px] text-muted">{contact.message.length}/1000</span></div><textarea id="contact-message" rows={4} maxLength={1001} className="field mt-2 resize-y" value={contact.message} onChange={(event) => { setContact({ ...contact, message: event.target.value }); clearError('message'); }} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />{fieldError('message')}</div>
        </fieldset>
      </div>

      <aside className="border border-accent bg-surface p-5 sm:p-6 xl:sticky xl:top-28 xl:col-span-5" aria-labelledby="estimate-title">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Estimation fictive</p>
        <h2 id="estimate-title" className="mt-3 font-display text-2xl font-bold text-paper">Votre flotte de démonstration</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">Montants imaginaires. Cette estimation n’est ni un devis ni une offre commerciale.</p>
        <div className="mt-6 border-t border-line">
          {estimate.lines.length === 0 ? <p className="border border-dashed border-line p-4 text-sm text-muted">Sélectionnez un modèle et des quantités valides pour afficher le détail.</p> : <ul>{estimate.lines.map((line) => <li key={line.label} className="border-b border-subtle py-4"><div className="flex justify-between gap-4 text-sm text-paper"><span>{line.label}</span><span className="shrink-0 font-mono text-xs">{formatPrice(line.amount)}</span></div><p className="mt-1 text-xs text-muted">{line.detail}</p></li>)}</ul>}
        </div>
        <div className="mt-5 flex items-end justify-between gap-4"><div><p className="font-mono text-[10px] uppercase tracking-wider text-muted">{estimate.totalRobots} robot(s) sélectionné(s)</p><p className="mt-2 text-sm text-paper">Total fictif</p></div><p className="font-display text-3xl font-bold text-accent">{formatPrice(estimate.total)}</p></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          <button type="button" className="btn-secondary" onClick={copyConfiguration}>Copier la configuration</button>
          <button type="button" className="btn-primary" onClick={downloadConfiguration}>Télécharger le rapport</button>
        </div>
        <button type="submit" className="mt-3 min-h-11 w-full px-3 font-mono text-xs font-bold uppercase tracking-wider text-paper underline decoration-line underline-offset-4 hover:decoration-accent">Vérifier tous les champs</button>
        <p className="mt-4 text-xs leading-relaxed text-muted">Aucun backend n’est connecté. Ces actions ne simulent pas un envoi réussi.</p>
        {status && <p role="status" className={'mt-4 border p-3 text-sm leading-relaxed ' + (status.includes('impossible') ? 'border-error text-error' : 'border-success text-success')}>{status}</p>}
        {exportText && <div className="mt-5"><label htmlFor="export-recap" className="field-label">Récapitulatif exportable</label><textarea ref={recapRef} id="export-recap" readOnly rows={10} value={exportText} onFocus={(event) => event.target.select()} className="field mt-2 resize-y font-mono text-xs" /></div>}
      </aside>
    </form>
  );
}
