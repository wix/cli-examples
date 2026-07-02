import { useState, useCallback, useEffect, useMemo, type FC, type FormEvent, type ChangeEvent } from 'react';
import classNames from 'classnames';
import type { A11y, Direction } from '@wix/editor-react-types';
import { convertA11yKeysToHtmlFormat, useStableId } from '@wix/react-component-utils';
import styles from './my-calculator-form.module.css';

export type CalculatorField = {
  id: string;
  label: string;
  placeholder?: string;
};

export type MyCalculatorFormProps = {
  id?: string;
  className?: string;
  title?: string;
  /** Short line under the title explaining what the calculator does. */
  whatItDoes?: string;
  fields?: Array<CalculatorField>;
  submitLabel?: string;
  resultsHeading?: string;
  totalLabel?: string;
  startOverLabel?: string;
  direction?: Direction;
  a11y?: A11y;
};

export const defaultProps = {
  title: 'Calculator',
  whatItDoes:
    'Fill in each value, then tap Calculate total to see their sum. Tap Start over to enter new numbers.',
  fields: [
    { id: 'field-1', label: 'Value 1', placeholder: '0' },
    { id: 'field-2', label: 'Value 2', placeholder: '0' },
    { id: 'field-3', label: 'Value 3', placeholder: '0' },
    { id: 'field-4', label: 'Value 4', placeholder: '0' },
  ],
  submitLabel: 'Calculate total',
  resultsHeading: 'Your total',
  totalLabel: 'Sum',
  startOverLabel: 'Start over',
} as const satisfies Omit<MyCalculatorFormProps, 'id' | 'className' | 'direction' | 'a11y'>;

type View = 'form' | 'results';

const createEmptyValues = (fields: Array<CalculatorField>): Record<string, string> =>
  Object.fromEntries(fields.map((field) => [field.id, '']));

const MyCalculatorForm: FC<MyCalculatorFormProps> = (props) => {
  const {
    id,
    className,
    title,
    whatItDoes = defaultProps.whatItDoes,
    fields = defaultProps.fields as Array<CalculatorField>,
    submitLabel = defaultProps.submitLabel,
    resultsHeading = defaultProps.resultsHeading,
    totalLabel = defaultProps.totalLabel,
    startOverLabel = defaultProps.startOverLabel,
    direction,
    a11y,
  } = props;

  const formFieldIdPrefix = useStableId(id);
  const [view, setView] = useState<View>('form');
  const [values, setValues] = useState<Record<string, string>>(() => createEmptyValues(fields));
  const [total, setTotal] = useState(0);

  const fieldsKey = useMemo(
    () =>
      fields
        .map((field) => [field.id, field.label, field.placeholder ?? ''].join('\u0000'))
        .join('\u0001'),
    [fields],
  );

  // Reset local state only when field definitions change (id/label/placeholder).
  // Harmony often passes a new `fields` array reference on every render; `[fields]` would reset on every keystroke.
  useEffect(() => {
    setValues(createEmptyValues(fields));
    setView('form');
    setTotal(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `fieldsKey` is the stability boundary; `fields` is current from this render
  }, [fieldsKey]);

  const handleChange = useCallback(
    (fieldId: string) => (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.currentTarget;
      if (input == null) return;
      setValues((previous) => ({ ...previous, [fieldId]: input.value }));
    },
    [],
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const sum = fields.reduce((accumulator, field) => {
        const parsed = Number.parseFloat(values[field.id] ?? '');
        return accumulator + (Number.isFinite(parsed) ? parsed : 0);
      }, 0);
      setTotal(sum);
      setView('results');
    },
    [fields, values],
  );

  const handleStartOver = useCallback(() => {
    setValues(createEmptyValues(fields));
    setTotal(0);
    setView('form');
  }, [fields]);

  const formattedTotal = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 10,
  }).format(total);

  const introText = whatItDoes?.trim() ?? '';

  return (
    <div
      id={id}
      dir={direction}
      className={classNames(
        'calculator-form',
        styles.calculatorForm,
        styles.fallbackDirection,
        className,
      )}
      {...(a11y ? convertA11yKeysToHtmlFormat(a11y) : undefined)}
    >
      <div className={classNames('intro', styles.intro)}>
        <h2 className={classNames('title', styles.title)}>{title}</h2>
        {introText ? (
          <p className={classNames('what-it-does', styles.whatItDoes)}>{introText}</p>
        ) : null}
      </div>

      <form
        className={classNames(styles.form, view === 'results' && styles.formHidden)}
        onSubmit={handleSubmit}
        noValidate
      >
        <div className={styles.fields}>
          {fields.map((field) => {
            const inputId = `${formFieldIdPrefix}-${field.id}`;
            return (
              <div key={field.id} className={styles.field}>
                <label htmlFor={inputId} className={classNames('field-label', styles.fieldLabel)}>
                  {field.label}
                </label>
                <input
                  id={inputId}
                  className={classNames('number-input', styles.numberInput)}
                  type="number"
                  inputMode="decimal"
                  step="any"
                  placeholder={field.placeholder}
                  value={values[field.id] ?? ''}
                  onChange={handleChange(field.id)}
                />
              </div>
            );
          })}
        </div>
        <button type="submit" className={classNames('submit-button', styles.submitButton)}>
          {submitLabel}
        </button>
      </form>

      <section
        className={classNames(styles.results, view === 'form' && styles.resultsHidden)}
        aria-live="polite"
        aria-atomic="true"
      >
        <h3 className={classNames('results-heading', styles.resultsHeading)}>{resultsHeading}</h3>
        <div className={styles.totalRow}>
          <span className={classNames('total-label', styles.totalLabel)}>{totalLabel}</span>
          <output className={classNames('total-value', styles.totalValue)}>{formattedTotal}</output>
        </div>
        <button
          type="button"
          className={classNames('start-over-button', styles.startOverButton)}
          onClick={handleStartOver}
        >
          {startOverLabel}
        </button>
      </section>
    </div>
  );
};

export default MyCalculatorForm;
