import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How do I place an order?',
      answer: 'Simply browse our collection, select the items you love, choose your size and color, and add them to your cart. Proceed to checkout when you\'re ready to complete your purchase. You can review your items before finalizing the order.'
    },
    {
      question: 'How can I track my order?',
      answer: 'Once your order is shipped, you will receive a confirmation email with a tracking number. You can use this number to track your package on the carrier\'s website. You can also check your order status in your account.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards including Visa, MasterCard, American Express, and Discover. We also accept PayPal and Apple Pay for your convenience. All transactions are secure and encrypted.'
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping typically takes 5-7 business days. Express shipping takes 2-3 business days. Same-day shipping is available for orders placed before 12pm EST. International shipping times vary by destination.'
    },
    {
      question: 'Can I return an item?',
      answer: 'Yes, we accept returns within 30 days of purchase. Items must be unworn, unwashed, and in original packaging with tags attached. Please visit our Returns page for detailed instructions on how to process your return.'
    },
    {
      question: 'How do I choose the right size?',
      answer: 'We provide a detailed size guide on our website to help you find the perfect fit. Measure your child according to our guide and compare with our size charts. If you\'re between sizes, we recommend sizing up for comfort.'
    },
    {
      question: 'Can I change my order after placing it?',
      answer: 'Orders can be modified within 1 hour of placement if they haven\'t been processed yet. Please contact our customer service team as soon as possible with your order number. Once an order is processed, modifications are not possible.'
    },
    {
      question: 'How can I contact customer support?',
      answer: 'You can reach our customer support team via email at hello@debebe.com or by phone at +1 (555) 123-4567. Our support hours are Monday-Friday 9am-6pm EST and Saturday 10am-4pm EST. We typically respond within 24 hours.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Header />
      <main className="faq-page">
        <div className="container">
          <h1 className="page-title">FREQUENTLY ASKED QUESTIONS</h1>
          <p className="page-subtitle">Find answers to common questions about shopping with DeBebe.</p>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className={`faq-question ${openIndex === index ? 'open' : ''}`}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={20} className={`chevron ${openIndex === index ? 'rotated' : ''}`} />
                </button>
                <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .faq-page {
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

        .faq-list {
          max-width: 800px;
        }

        .faq-item {
          border-bottom: 1px solid var(--border-color);
        }

        .faq-item:last-child {
          border-bottom: none;
        }

        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 0;
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .faq-question:hover {
          color: var(--accent-color);
        }

        .faq-question.open {
          color: var(--accent-color);
        }

        .chevron {
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }

        .chevron.rotated {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
        }

        .faq-answer.open {
          max-height: 500px;
          padding-bottom: 24px;
        }

        .faq-answer p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin: 0;
        }

        @media (max-width: 768px) {
          .faq-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .faq-question {
            font-size: 14px;
            padding: 20px 0;
          }
        }
      `}</style>
    </>
  );
};

export default FAQ;
