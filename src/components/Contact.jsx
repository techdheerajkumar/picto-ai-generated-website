import { useState } from 'react';
import { CONTACT_DETAILS, CONTACT_SOCIALS } from '../data.js';
import { Button, SocialLinks } from './ui.jsx';

const EMPTY = { name: '', email: '', location: '', budget: '', subject: '', message: '' };

function Field({ name, label, required, value, onChange, error, as = 'input', className = '', type = 'text' }) {
  const Tag = as;
  return (
    <label className={`field ${error ? 'has-error' : ''} ${className}`}>
      <span className="visually-hidden">{label}</span>
      <Tag
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? 1 : undefined}
        placeholder={`${label}${required ? '*' : ''}`}
        value={value}
        onChange={onChange}
        required={required}
      />
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
    setSent(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    ['name', 'budget', 'subject', 'message'].forEach((k) => {
      if (!form[k].trim()) next[k] = 'This field is required';
    });
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // No backend yet — hook an API call or form service in here.
      setSent(true);
      setForm(EMPTY);
    }
  };

  const fieldProps = (name) => ({ name, value: form[name], onChange, error: errors[name] });

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__card">
          <div className="contact__info">
            <div className="contact__heading">
              <h2 className="h2">Let’s discuss your Project</h2>
              <p>There are many variations of passages of Lorem Ipsu available. but the majority have suffered alte.</p>
            </div>
            <ul className="contact__details">
              {CONTACT_DETAILS.map((d) => (
                <li key={d.label}>
                  <a className="address-card" href={d.href || '#contact'}>
                    <span className="address-card__icon">
                      <img className="address-card__pin" src="./assets/pin.svg" alt="" width="24" height="24" />
                      <img
                        className="address-card__pin address-card__pin--hover"
                        src="./assets/pin-hover.svg"
                        alt=""
                        width="24"
                        height="24"
                      />
                    </span>
                    <span className="address-card__text">
                      <span className="address-card__label">{d.label}</span>
                      <span className="address-card__value">{d.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <SocialLinks items={CONTACT_SOCIALS} />
          </div>

          <form className="contact__form" onSubmit={onSubmit} noValidate>
            <p className="contact__form-intro">
              There are many variations of passages of Lorem Ipsu available, but the majority have suffered alte.
            </p>
            <div className="contact__fields">
              <Field label="Name" required {...fieldProps('name')} />
              <Field label="Email" type="email" required {...fieldProps('email')} />
              <Field label="Location" {...fieldProps('location')} />
              <div className="contact__row">
                <Field label="Budget" required className="field--budget" {...fieldProps('budget')} />
                <Field label="Subject" required className="field--subject" {...fieldProps('subject')} />
              </div>
              <Field label="Message" as="textarea" required className="field--message" {...fieldProps('message')} />
            </div>
            <div className="contact__submit">
              <Button type="submit" icon="./assets/icon-send.svg">
                Submit
              </Button>
              {sent && (
                <p className="contact__success" role="status">
                  Thanks! Your message has been sent.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
