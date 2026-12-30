type ChipsProps<T extends string> = {
  name: string;
  legend: string;
  hideLegend?: boolean;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
};

export function Chips<T extends string>({ name, legend, hideLegend, options, value, onChange }: ChipsProps<T>) {
  return (
    <fieldset>
      <legend className={hideLegend ? 'sr' : undefined}>{legend}</legend>
      {options.map(([id, label]) => (
        <label className="chip" key={id}>
          <input type="radio" name={name} value={id} checked={id === value} onChange={() => onChange(id)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
