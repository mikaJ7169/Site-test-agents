import { environmentIds, optionIds, type EnvironmentId, type OptionId } from '@/data/pricing';
import { productIds, type ProductId } from '@/data/products';

export type Contact = { name: string; email: string; company: string; message: string };
export type FleetFormInput = {
  selected: ProductId[];
  quantities: Record<ProductId, string>;
  environment: string;
  options: OptionId[];
  contact: Contact;
};

export function quantitiesForSelection(selected: ProductId[], quantities: Record<ProductId, string>) {
  return Object.fromEntries(productIds.map((id) => [
    id,
    selected.includes(id) ? Number(quantities[id]) || 0 : 0
  ])) as Record<ProductId, number>;
}

export function validateFleetInput(input: FleetFormInput) {
  const errors: Record<string, string> = {};
  if (input.selected.length === 0) errors.models = 'Sélectionnez au moins un modèle.';

  for (const id of productIds) {
    if (!input.selected.includes(id)) continue;
    const value = input.quantities[id];
    const quantity = Number(value);
    if (value.trim() === '' || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      errors['quantity-' + id] = 'Saisissez une quantité entière entre 1 et 20.';
    }
  }

  if (!environmentIds.includes(input.environment as EnvironmentId)) {
    errors.environment = 'Sélectionnez un environnement.';
  }
  if (input.options.some((option) => !optionIds.includes(option))) {
    errors.options = 'Une option sélectionnée est invalide.';
  }
  if (input.contact.name.trim().length < 2) errors.name = 'Saisissez votre nom (2 caractères minimum).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.contact.email.trim())) {
    errors.email = 'Saisissez une adresse e-mail valide.';
  }
  if (input.contact.company.trim().length < 2) errors.company = 'Saisissez votre société ou organisation.';
  if (input.contact.message.length > 1000) errors.message = 'Le message ne doit pas dépasser 1 000 caractères.';
  return errors;
}

export function isValidProductList(value: string | null): ProductId[] {
  if (!value) return ['h1'];
  const ids = value.split(',').filter((id): id is ProductId => productIds.includes(id as ProductId));
  return ids.length > 0 ? Array.from(new Set(ids)) : ['h1'];
}

export function parseEnvironment(value: string | null): EnvironmentId | '' {
  return value && environmentIds.includes(value as EnvironmentId) ? value as EnvironmentId : '';
}

export function parseOptionList(value: string | null): OptionId[] {
  if (!value) return [];
  return Array.from(new Set(value.split(',').filter((id): id is OptionId => optionIds.includes(id as OptionId))));
}
