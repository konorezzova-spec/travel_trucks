'use client';

import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import css from './Book.module.css';
import { BookCamper } from '@/lib/api/clientApi';
import toast from 'react-hot-toast';
import axios from 'axios';

interface BookProps {
  camperId: string;
}

interface BookFormValues {
  name: string;
  email: string;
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

export default function Book({ camperId }: BookProps) {
  const handleSubmit = async (values: BookFormValues, actions: FormikHelpers<BookFormValues>) => {
    try {
      const response = await BookCamper(camperId, values);

      toast.success(response.message);
      actions.resetForm();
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

  return (
    <section className={css.container}>
      <div>
        <h2>Book your campervan now</h2>
        <p className={css.text}>Stay connected! We are always ready to help you.</p>
      </div>
      <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form className={css.form}>
            <Field type="text" name="name" placeholder="Name&#42;" />
            <ErrorMessage name="name" component="span" className={css.error} />

            <Field type="email" name="email" placeholder="Email&#42;" />
            <ErrorMessage name="email" component="span" className={css.error} />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send'}
            </button>
          </Form>
        )}
      </Formik>
    </section>
  );
}
