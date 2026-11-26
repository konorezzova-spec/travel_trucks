import { usePathname, useSearchParams } from 'next/navigation';
import css from './CamperFilter.module.css';
import { useRouter } from 'next/navigation';

const camperForms = [
  { label: 'Alcove', value: 'alcove' },
  { label: 'Panel Van', value: 'panel_van' },
  { label: 'Integrated', value: 'integrated' },
  { label: 'Semi Integrated', value: 'semi_integrated' },
];
const camperEngines = [
  { label: 'Diesel', value: 'diesel' },
  { label: 'Petrol', value: 'petrol' },
  { label: 'Hybrid', value: 'hybrid' },
  { label: 'Electric', value: 'electric' },
];
const camperTransmissions = [
  { label: 'Automatic', value: 'automatic' },
  { label: 'Manual', value: 'manual' },
];

export default function CamperFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSubmit = (formData: FormData) => {
    const params = {
      location: (formData.get('location') as string) || '',
      forms: (formData.get('forms') as string) || '',
      engines: (formData.get('engines') as string) || '',
      transmissions: (formData.get('transmissions') as string) || '',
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
      forms: '',
      engines: '',
      transmissions: '',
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
          <input type="text" name="location" placeholder="Kyiv" />
        </label>

        <h3>Filters</h3>

        <fieldset className={css.fieldset}>
          <legend>Camper form</legend>
          {camperForms.map(item => (
            <label key={item.value}>
              <input className={css.radio} type="radio" name="forms" value={item.value} />
              {item.label}
            </label>
          ))}
        </fieldset>

        <fieldset className={css.fieldset}>
          <legend>Engine</legend>
          {camperEngines.map(engine => (
            <label key={engine.value}>
              <input className={css.radio} type="radio" name="engines" value={engine.value} />
              {engine.label}
            </label>
          ))}
        </fieldset>

        <fieldset className={css.fieldset}>
          <legend>Transmission</legend>
          {camperTransmissions.map(item => (
            <label key={item.value}>
              <input className={css.radio} type="radio" name="transmissions" value={item.value} />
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
