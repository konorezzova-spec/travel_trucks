import { usePathname, useSearchParams } from 'next/navigation';
import css from './CamperFilter.module.css';
import { useRouter } from 'next/navigation';
import { Filters } from '@/types/filters';

const normalizeValue = (value: string) => {
  return value
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b[a-z]/g, char => char.toUpperCase());
};
const getFilterOptions = (values: string[]) => {
  return values.map(value => ({
    label: normalizeValue(value),
    value,
  }));
};

interface CamperFilterProps {
  filters: Filters;
}
export default function CamperFilter({ filters }: CamperFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const camperForms = getFilterOptions(filters.forms);
  const camperEngines = getFilterOptions(filters.engines);
  const camperTransmissions = getFilterOptions(filters.transmissions);

  const handleSubmit = (formData: FormData) => {
    const params = {
      location: (formData.get('location') as string).trim(),
      form: (formData.get('form') as string) || '',
      engine: (formData.get('engine') as string) || '',
      transmission: (formData.get('transmission') as string) || '',
    };
    updateParams(params);
  };

  // Оновлення URL
  const updateParams = (filters: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const handleClear = () => {
    updateParams({
      location: '',
      form: '',
      engine: '',
      transmission: '',
    });
  };

  return (
    <>
      <form className={css.form} action={handleSubmit}>
        <label className={css.location}>
          Location
          <svg className={css.svg} width="20" height="20" aria-hidden="true">
            <use href="/symbol-defs.svg#map" />
          </svg>
          <input
            type="text"
            name="location"
            placeholder="Kyiv"
            defaultValue={searchParams.get('location') ?? ''}
            onChange={e => {
              e.target.value = normalizeValue(e.target.value.replace(/[^a-z]/gi, ''));
            }}
          />
        </label>

        <h3>Filters</h3>

        <fieldset className={css.fieldset}>
          <legend>Camper form</legend>
          {camperForms.map(item => (
            <label key={item.value}>
              <input
                className={css.radio}
                type="radio"
                name="form"
                value={item.value}
                defaultChecked={searchParams.get('form') === item.value}
              />
              {item.label}
            </label>
          ))}
        </fieldset>

        <fieldset className={css.fieldset}>
          <legend>Engine</legend>
          {camperEngines.map(engine => (
            <label key={engine.value}>
              <input
                className={css.radio}
                type="radio"
                name="engine"
                value={engine.value}
                defaultChecked={searchParams.get('engine') === engine.value}
              />
              {engine.label}
            </label>
          ))}
        </fieldset>

        <fieldset className={css.fieldset}>
          <legend>Transmission</legend>
          {camperTransmissions.map(item => (
            <label key={item.value}>
              <input
                className={css.radio}
                type="radio"
                name="transmission"
                value={item.value}
                defaultChecked={searchParams.get('transmission') === item.value}
              />
              {item.label}
            </label>
          ))}
        </fieldset>

        <button className={css.search} type="submit">
          Search
        </button>
        <button className={css.clear} type="button" onClick={handleClear}>
          <svg className={css.svg} width="24" height="24" aria-hidden="true">
            <use href="/symbol-defs.svg#close" />
          </svg>
          Clear filters
        </button>
      </form>
    </>
  );
}
