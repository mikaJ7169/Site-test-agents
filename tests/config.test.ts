import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidProductList, parseEnvironment, parseOptionList, quantitiesForSelection, validateFleetInput, type Contact, type FleetFormInput } from '../lib/config';

const contact: Contact = { name: 'Ada Lovelace', email: 'ada@example.org', company: 'Atelier', message: '' };
const validInput: FleetFormInput = {
  selected: ['h1'], quantities: { h1: '1', r1: '1', air: '1' },
  environment: 'entrepot', options: [], contact
};

test('accepte une configuration valide et ignore les quantités non sélectionnées', () => {
  assert.deepEqual(validateFleetInput(validInput), {});
  assert.deepEqual(quantitiesForSelection(['air'], validInput.quantities), { h1: 0, r1: 0, air: 1 });
});

test('signale les modèles, quantités, environnement et coordonnées invalides', () => {
  const errors = validateFleetInput({
    ...validInput, selected: [], environment: '',
    contact: { name: '', email: 'incorrect', company: '', message: 'x'.repeat(1001) }
  });
  assert.ok(errors.models && errors.environment && errors.name && errors.email && errors.company && errors.message);
  assert.equal(errors['quantity-h1'], undefined);
  assert.ok(validateFleetInput({ ...validInput, quantities: { ...validInput.quantities, h1: '0' } })['quantity-h1']);
  assert.ok(validateFleetInput({ ...validInput, quantities: { ...validInput.quantities, h1: '21' } })['quantity-h1']);
  assert.ok(validateFleetInput({ ...validInput, quantities: { ...validInput.quantities, h1: '1.5' } })['quantity-h1']);
});

test('nettoie les listes URL et déduplique les identifiants valides', () => {
  assert.deepEqual(isValidProductList('h1,h1,air,inconnu'), ['h1', 'air']);
  assert.deepEqual(isValidProductList('inconnu'), ['h1']);
  assert.deepEqual(isValidProductList(null), ['h1']);
  assert.equal(parseEnvironment('tertiaire'), 'tertiaire');
  assert.equal(parseEnvironment('inconnu'), '');
  assert.deepEqual(parseOptionList('formation,formation,invalide'), ['formation']);
});
