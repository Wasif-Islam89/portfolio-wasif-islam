import { useState } from 'react';
import { Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CONTACT_EMAIL = 'wasifdev4@gmail.com';

const SERVICE_LABELS = {
  fullstack: 'Full Stack (MERN) Application',
  react: 'React Web Application',
  tailwind: 'Responsive UI & Tailwind',
  backend: 'Node.js, Express & MongoDB API',
  other: 'Other / Consultation',
};

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  service: 'react',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        text: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    const serviceLabel = SERVICE_LABELS[formData.service] || formData.service;
    const mailSubject = `[Portfolio] ${formData.subject.trim()} (${serviceLabel})`;
    const mailBody = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Service: ${serviceLabel}`,
      '',
      formData.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoHref;

    setFeedback({
      type: 'info',
      text: `Direct form backend is not configured yet. Your email client should open to send this message to ${CONTACT_EMAIL}.`,
    });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          tag="Let's Connect"
          title="Get In"
          accent="Touch"
          subtitle="Have a project in mind or want to collaborate? Feel free to reach out."
        />

        <div className="contact-grid fade-in-up">
          <div className="contact-form-wrap glass">
            <form className="contact-form" id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    required
                  />
                  {errors.subject && <span className="field-error">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="service-type">Service Needed</label>
                  <select
                    id="service-type"
                    name="service"
                    className="form-select"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="fullstack">Full Stack (MERN) Application</option>
                    <option value="react">React Web Application</option>
                    <option value="tailwind">Responsive UI &amp; Tailwind</option>
                    <option value="backend">Node.js, Express &amp; MongoDB API</option>
                    <option value="other">Other / Consultation</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or frontend requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  required
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <div className="form-submit-wrap">
                <button type="submit" className="btn btn-primary btn-submit">
                  <span>Send Message</span>
                  <Send size={17} aria-hidden="true" />
                </button>
              </div>

              {feedback && (
                <div
                  className={`form-feedback ${feedback.type}`}
                  id="form-feedback"
                  role="status"
                  aria-live="polite"
                >
                  {feedback.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
