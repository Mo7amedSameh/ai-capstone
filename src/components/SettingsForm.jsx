import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import FormField from './FormField';
import { settingsDefaultValues, settingsSchema } from '../lib/settingsSchema';

function SettingsForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: settingsDefaultValues,
    resolver: zodResolver(settingsSchema),
    mode: 'onChange',
  });

  const onSubmit = (values) => {
    console.info('Settings saved', values);
  };

  return (
    <section className="settings-shell" aria-labelledby="settings-heading">
      <div className="settings-card">
        <div className="settings-header">
          <h1 id="settings-heading">Settings</h1>
          <p>Update your profile information.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} aria-label="Settings form" noValidate>
          <div className="settings-fields">
            <FormField
              id="fullName"
              label="Full Name"
              autoComplete="name"
              register={register('fullName')}
              error={errors.fullName}
              placeholder="Ada Lovelace"
            />

            <FormField
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              register={register('email')}
              error={errors.email}
              placeholder="ada@example.com"
            />

            <FormField
              id="password"
              label="Password"
              type="password"
              autoComplete="new-password"
              register={register('password')}
              error={errors.password}
              placeholder="At least 8 characters"
            />
          </div>

          <button type="submit" disabled={!isValid} className="settings-submit">
            Save
          </button>
        </form>
      </div>
    </section>
  );
}

export default SettingsForm;
