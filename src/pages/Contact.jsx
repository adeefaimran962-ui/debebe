import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Mail, Phone, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
      });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  return (
    <>
      <Header />
      <main className="contact-page">
        <div className="container">
          <h1 className="page-title">CONTACT US</h1>
          <p className="page-subtitle">We're here to help. Get in touch with our team.</p>

          <div className="contact-layout">
            <div className="contact-info">
              <h2>Contact Information</h2>
              
              <div className="info-item">
                <Mail size={24} className="info-icon" />
                <div>
                  <h3>Email</h3>
                  <p>hello@debebe.com</p>
                </div>
              </div>

              <div className="info-item">
                <Phone size={24} className="info-icon" />
                <div>
                  <h3>Phone</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="info-item">
                <Clock size={24} className="info-icon" />
                <div>
                  <h3>Customer Support Hours</h3>
                  <p>Monday - Friday: 9am - 6pm EST</p>
                  <p>Saturday: 10am - 4pm EST</p>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {isSubmitted ? (
                <div className="success-message">
                  <h3>Thank you!</h3>
                  <p>Your message has been received. We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={errors.firstName ? 'error' : ''}
                      />
                      {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                    </div>

                    <div className="form-group">
                      <label>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={errors.lastName ? 'error' : ''}
                      />
                      {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label>Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={errors.subject ? 'error' : ''}
                    />
                    {errors.subject && <span className="error-text">{errors.subject}</span>}
                  </div>

                  <div className="form-group">
                    <label>Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={errors.message ? 'error' : ''}
                    />
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn-primary">
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .contact-page {
          flex: 1;
          padding: 48px 0;
        }

        .page-title {
          font-size: 36px;
          font-weight: 400;
          margin: 0 0 8px;
        }

        .page-subtitle {
          color: var(--text-secondary);
          font-size: 16px;
          margin: 0 0 48px;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 64px;
        }

        .contact-info h2 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 32px;
        }

        .info-item {
          display: flex;
          gap: 16px;
          margin-bottom: 32px;
        }

        .info-icon {
          color: var(--accent-color);
          flex-shrink: 0;
        }

        .info-item h3 {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 4px;
        }

        .info-item p {
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.6;
        }

        .contact-form {
          background: white;
          padding: 32px;
          border: 1px solid var(--border-color);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid var(--border-color);
          font-size: 14px;
          font-family: inherit;
          transition: border-color 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--text-primary);
        }

        .form-group input.error,
        .form-group textarea.error {
          border-color: #e74c3c;
        }

        .error-text {
          display: block;
          color: #e74c3c;
          font-size: 12px;
          margin-top: 4px;
        }

        .btn-primary {
          width: 100%;
          padding: 16px 32px;
          background: var(--text-primary);
          color: white;
          border: none;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .btn-primary:hover {
          background: var(--accent-color);
        }

        .success-message {
          background: #27ae60;
          color: white;
          padding: 48px 32px;
          text-align: center;
          border-radius: 4px;
        }

        .success-message h3 {
          font-size: 24px;
          margin: 0 0 8px;
        }

        .success-message p {
          margin: 0;
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .contact-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .contact-layout {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .contact-form {
            padding: 24px;
          }
        }
      `}</style>
    </>
  );
};

export default Contact;
