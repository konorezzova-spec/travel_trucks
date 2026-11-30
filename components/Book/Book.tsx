'use client';

import { Form, Formik, FormikHelpers, useFormikContext } from 'formik';
import * as Yup from 'yup';
import css from './Book.module.css';
import { BookCamper } from '@/lib/api/clientApi';
import toast from 'react-hot-toast';
import axios from 'axios';
import CustomInput from './CustomInput';
import { BookFormValues } from '@/types/bookForm';
import { useBookFormStore } from '@/lib/store/formStore';
import { useEffect } from 'react';

interface BookProps {
  camperId: string;
}

const initialValues: BookFormValues = {
  name: '',
  email: '',
};

const schema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(20, 'Name is too long!')
    .matches(/^[a-zA-Z]+$/, 'Only English letters are allowed')
    .required('Please enter your name.'),

  email: Yup.string().email('Invalid email address').required('Please enter your email.'),
});

// Створюємо дочірній компонент, щоб отримати доступ до контексту Formik.
// useFormikContext не можна використовувати поза провайдером Formik.
function BookFields() {
  const { values, isSubmitting } = useFormikContext<BookFormValues>();
  const { setDraft } = useBookFormStore();

  useEffect(() => {
    setDraft(values);
  }, [values, setDraft]);

  return (
    <>
      <CustomInput name="name" placeholder="Name&#42;" />
      <CustomInput name="email" placeholder="Email&#42;" />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send'}
      </button>
    </>
  );
}

export default function Book({ camperId }: BookProps) {
  const { draft, clearDraft, hasHydrated } = useBookFormStore();

  const handleSubmit = async (values: BookFormValues, actions: FormikHelpers<BookFormValues>) => {
    try {
      const response = await BookCamper(camperId, values);

      toast.success(response.message);
      clearDraft();
      actions.resetForm({ values: initialValues });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || 'Booking failed');
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } finally {
      actions.setSubmitting(false);
    }
  };

  // Очікуємо відновлення стану Zustand із LocalStorage
  if (!hasHydrated) {
    return null;
  }

  // Після гідратації передаємо відновлену чернетку у Formik
  return (
    <section className={css.container}>
      <div>
        <h2>Book your campervan now</h2>
        <p className={css.text}>Stay connected! We are always ready to help you.</p>
      </div>

      <Formik initialValues={draft} validationSchema={schema} onSubmit={handleSubmit}>
        <Form className={css.form}>
          <BookFields />
        </Form>
      </Formik>
    </section>
  );
}
