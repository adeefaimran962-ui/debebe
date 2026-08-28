import Header from '../components/Header';
import Footer from '../components/Footer';

const SizeGuide = () => {
  const babySizes = [
    { size: 'Newborn', age: '0-3 months', height: '50-56 cm', chest: '40-43 cm', waist: '38-40 cm' },
    { size: '0-3M', age: '0-3 months', height: '56-62 cm', chest: '43-46 cm', waist: '40-42 cm' },
    { size: '3-6M', age: '3-6 months', height: '62-68 cm', chest: '46-49 cm', waist: '42-44 cm' },
    { size: '6-12M', age: '6-12 months', height: '68-76 cm', chest: '49-52 cm', waist: '44-46 cm' },
    { size: '1-2Y', age: '12-24 months', height: '76-86 cm', chest: '52-55 cm', waist: '46-48 cm' }
  ];

  const kidsSizes = [
    { size: '2-4Y', age: '2-4 years', height: '86-98 cm', chest: '55-58 cm', waist: '48-50 cm' },
    { size: '4-6Y', age: '4-6 years', height: '98-110 cm', chest: '58-62 cm', waist: '50-53 cm' },
    { size: '6-8Y', age: '6-8 years', height: '110-122 cm', chest: '62-66 cm', waist: '53-56 cm' },
    { size: '8-10Y', age: '8-10 years', height: '122-134 cm', chest: '66-70 cm', waist: '56-59 cm' },
    { size: '10-12Y', age: '10-12 years', height: '134-146 cm', chest: '70-74 cm', waist: '59-62 cm' }
  ];

  return (
    <>
      <Header />
      <main className="size-guide-page">
        <div className="container">
          <h1 className="page-title">SIZE GUIDE</h1>
          <p className="page-subtitle">Find the perfect fit for your little one.</p>

          <section className="size-section">
            <h2>BABY</h2>
            <div className="table-wrapper">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Age</th>
                    <th>Height</th>
                    <th>Chest</th>
                    <th>Waist</th>
                  </tr>
                </thead>
                <tbody>
                  {babySizes.map((item, index) => (
                    <tr key={index}>
                      <td>{item.size}</td>
                      <td>{item.age}</td>
                      <td>{item.height}</td>
                      <td>{item.chest}</td>
                      <td>{item.waist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="size-section">
            <h2>KIDS</h2>
            <div className="table-wrapper">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Age</th>
                    <th>Height</th>
                    <th>Chest</th>
                    <th>Waist</th>
                  </tr>
                </thead>
                <tbody>
                  {kidsSizes.map((item, index) => (
                    <tr key={index}>
                      <td>{item.size}</td>
                      <td>{item.age}</td>
                      <td>{item.height}</td>
                      <td>{item.chest}</td>
                      <td>{item.waist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="tips-section">
            <h2>SIZING TIPS</h2>
            <ul>
              <li>Measure your child while they are standing straight</li>
              <li>If your child is between sizes, we recommend sizing up for comfort</li>
              <li>Consider room for growth when choosing sizes</li>
              <li>Refer to individual product descriptions for specific fit notes</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .size-guide-page {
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

        .size-section {
          margin-bottom: 48px;
        }

        .size-section h2 {
          font-size: 24px;
          font-weight: 500;
          margin: 0 0 24px;
        }

        .table-wrapper {
          overflow-x: auto;
          border: 1px solid var(--border-color);
        }

        .size-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px;
        }

        .size-table th,
        .size-table td {
          padding: 16px;
          text-align: left;
          border-bottom: 1px solid var(--border-color);
        }

        .size-table th {
          background: var(--bg-secondary);
          font-weight: 600;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .size-table td {
          font-size: 14px;
        }

        .size-table tr:last-child td {
          border-bottom: none;
        }

        .tips-section {
          background: var(--bg-secondary);
          padding: 32px;
          border-radius: 4px;
        }

        .tips-section h2 {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 16px;
        }

        .tips-section ul {
          margin: 0;
          padding-left: 20px;
        }

        .tips-section li {
          margin-bottom: 8px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .size-guide-page {
            padding: 32px 0;
          }

          .page-title {
            font-size: 28px;
          }

          .size-section {
            margin-bottom: 32px;
          }

          .size-section h2 {
            font-size: 20px;
          }

          .tips-section {
            padding: 24px;
          }
        }
      `}</style>
    </>
  );
};

export default SizeGuide;
