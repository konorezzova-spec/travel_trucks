import { useField } from 'formik';
import css from './CustomInput.module.css';

interface Props {
  name: string;
  placeholder: string;
}

export default function CustomInput({ name, placeholder }: Props) {
  const [field, meta] = useField<string>(name);

  const hasError = meta.touched && Boolean(meta.error);

  return (
    <div className={css.field}>
      <div className={`${css.inputWrapper} ${hasError ? css.error : ''}`}>
        {hasError && <label className={css.label}>{placeholder}</label>}

        <input {...field} placeholder={!hasError ? placeholder : ''} />

        {hasError && <span className={css.errorIcon}>!</span>}
      </div>

      {hasError && <p className={css.errorMessage}>{meta.error}</p>}
    </div>
  );
}
