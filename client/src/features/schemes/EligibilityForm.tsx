// Non-identifying civilian profile form for deterministic eligibility evaluation.

import { CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { useState, type JSX, type SyntheticEvent } from 'react';
import type {
  BeneficiaryGroup,
  EducationStage,
  EligibilityRequest,
  IncomeBracket,
} from '../../lib/api-types.ts';

interface EligibilityFormProps {
  isSubmitting: boolean;
  onEvaluate: (profile: EligibilityRequest) => Promise<void>;
}

const BENEFICIARY_OPTIONS: readonly [BeneficiaryGroup, string][] = [
  ['serving_family', 'Serving Personnel Family'],
  ['veteran_family', 'Veteran / ESM Family'],
  ['veer_nari', 'Veer Nari / Bereaved Family'],
  ['dependent_child', 'Dependent Student / Child'],
];

const EDUCATION_OPTIONS: readonly [EducationStage, string][] = [
  ['none', 'Not Seeking Education Grant'],
  ['school', 'School (Classes 1–12)'],
  ['undergraduate', 'Undergraduate / Professional Degree'],
  ['postgraduate_professional', 'Postgraduate / Technical Degree'],
];

const INCOME_OPTIONS: readonly [IncomeBracket, string][] = [
  ['any', 'Prefer Not to Specify / Varies'],
  ['below_threshold', 'Non-Pensioner / Low Civilian Income'],
  ['middle', 'Pensioner / Middle Income'],
];

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: readonly [T, string][];
  onChange: (value: T) => void;
}): JSX.Element {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="select-input"
        value={value}
        onChange={(event) => {
          onChange(event.target.value as T);
        }}
      >
        {options.map(([optValue, optLabel]) => (
          <option key={optValue} value={optValue}>
            {optLabel}
          </option>
        ))}
      </select>
    </div>
  );
}

function MedicalSupportToggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}): JSX.Element {
  return (
    <div className="checkbox-row">
      <input
        id="elig-medical"
        type="checkbox"
        checked={checked}
        onChange={(event) => {
          onChange(event.target.checked);
        }}
      />
      <label htmlFor="elig-medical">Include medical treatment or ECHS care needs</label>
    </div>
  );
}

/** Collects non-identifying family attributes to run deterministic eligibility checks. */
export function EligibilityForm({ isSubmitting, onEvaluate }: EligibilityFormProps): JSX.Element {
  const [beneficiary, setBeneficiary] = useState<BeneficiaryGroup>('veteran_family');
  const [educationStage, setEducationStage] = useState<EducationStage>('none');
  const [incomeBracket, setIncomeBracket] = useState<IncomeBracket>('any');
  const [needsMedicalSupport, setNeedsMedicalSupport] = useState(false);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void onEvaluate({ beneficiary, educationStage, incomeBracket, needsMedicalSupport });
  };

  return (
    <form className="card" onSubmit={handleSubmit} aria-labelledby="eligibility-form-heading">
      <h2 id="eligibility-form-heading" className="heading-with-icon">
        <SlidersHorizontal className="icon" size={19} aria-hidden="true" />
        <span>Check Basic Eligibility</span>
      </h2>
      <p className="field-hint">
        Uses non-identifying civilian attributes only. Nothing is stored on the server.
      </p>
      <SelectField
        id="elig-beneficiary"
        label="Beneficiary Status"
        value={beneficiary}
        options={BENEFICIARY_OPTIONS}
        onChange={setBeneficiary}
      />
      <SelectField
        id="elig-education"
        label="Dependent Education Stage"
        value={educationStage}
        options={EDUCATION_OPTIONS}
        onChange={setEducationStage}
      />
      <SelectField
        id="elig-income"
        label="Civilian Income Bracket"
        value={incomeBracket}
        options={INCOME_OPTIONS}
        onChange={setIncomeBracket}
      />
      <MedicalSupportToggle checked={needsMedicalSupport} onChange={setNeedsMedicalSupport} />
      <button
        className="button"
        type="submit"
        disabled={isSubmitting}
        style={{ marginTop: '0.5rem' }}
      >
        <CheckCircle2 className="icon" size={17} aria-hidden="true" />
        <span>Evaluate Eligibility</span>
      </button>
    </form>
  );
}
