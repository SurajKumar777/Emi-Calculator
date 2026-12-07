
import { useState } from 'react';
import styles from './App.module.css'
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const [formData, setFormData] = useState({
    loanAmount: 100000,
    loanTerm: 5,
    interestRate: 6.5,
  });
  const [emiResult, setEmiResult] = useState({
    emi: 0,
    totalInterest: 0,
    totalPayment: 0,
    forYears: 0,
  });

  const [error, setError] = useState({
    loanAmount: '',
    loanTerm: '',
    interestRate: '',
  });

  const validationRules = {
    loanAmount: {
      min: 100000,
      max: 100000000,
      message: 'Loan amount must be between ₹100,000 and ₹100,000,000',
    },
    loanTerm: {
      min: 1,
      max: 30,
      message: 'Loan term must be between 1 and 30 years',
    },
    interestRate: {
      min: 1,
      max: 30,
      message: 'Interest rate must be between 1% and 30%',
    },
  };

  const formatCurrency = (amount: number) => {
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

  const handleInputChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    const rules = validationRules[field];

    if (value === '') {
      setFormData(prev => ({
        ...prev,
        [field]: '',
      }));

      setError(prev => ({
        ...prev,
        [field]: 'This field is required',
      }));

      return;
    }

    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) return;

    

    if (numericValue < rules.min ) {
      setError(prev => ({
        ...prev,
        [field]: rules.message,
      }));
      setFormData(prev => ({
      ...prev,
      [field]: numericValue,
    }));
    } else {
      setError(prev => ({
        ...prev,
        [field]: '',
      }));
      setFormData(prev => ({
      ...prev,
      [field]: numericValue,
    }));
    }

    if(numericValue > rules.max){
      setError(prev => ({
        ...prev,
        [field]: '',
      }));
      setFormData(prev => ({
      ...prev,
      [field]: rules.max,
    }));
    }
  };

  const ErrorIcon = ({ message }: { message: string }) => {
    if (!message) return null;

    return (
      <i
        className="fas fa-info-circle"
        style={{
          fontSize: '20px',
          color: 'red',
          cursor: 'pointer',
        }}
        title={message}
        onClick={() => window.alert(message)}
      />
    );
  };


  const handleCalculate = () => {
    if (error.loanAmount || error.loanTerm || error.interestRate) {
      window.alert('Please fix the errors before calculating.');
      return;
    }

    const principal = Number(formData.loanAmount);
  const annualRate = Number(formData.interestRate);
  const years = Number(formData.loanTerm);

  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = years * 12;
  

  if (monthlyRate === 0) {
    return principal / totalMonths;
  }

  const emi =
    (principal *
      monthlyRate *
      Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1);

    setEmiResult({
      emi: emi,
      totalInterest: emi * totalMonths - principal,
      totalPayment: emi * totalMonths,
      forYears: years,
    });
  }

  return (
    <>
      <section className={styles.containerMain}>
        <section className={styles.containerCenter}>
          <h1 className={styles.heading}>EMI Calculator</h1>
          <div className={styles.divider}> </div>
          <div className={styles.container}>
            <section className={styles.containerLeft}>
              <div className={styles.loanAmount}>
                <div className={styles.inputLayout}>
                  <p>Loan Amount</p>
                  <div className={styles.errorWrapper}>
                    <ErrorIcon message={error.loanAmount} />

                    <div className={styles.inputWrapper}>
                      <span>₹</span>
                      <input
                        type="number"
                        placeholder="Enter Loan Amount"
                        value={formData.loanAmount}
                        onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <input type="range" className={styles.rangeInput} min="100000" max="100000000" step="100" value={formData   .loanAmount} onChange={(e) => handleInputChange('loanAmount', e.target.value)} />
              </div>

              <div className={styles.loanTerm}>
                <div className={styles.inputLayout}>
                  <p>Loan Term (Years)</p>
                  <div className={styles.errorWrapper}>
                    <ErrorIcon message={error.loanTerm} />

                    <div className={styles.inputWrapper}>
                      <input
                        type="number"
                        placeholder="Enter Loan Years"
                        value={formData.loanTerm}
                        onChange={(e) => handleInputChange('loanTerm', e.target.value)}
                      />
                      <span>Yr</span>
                    </div></div>
                </div>
                <input type="range" className={styles.rangeInput} min="1" max="30" step="1" value={formData.loanTerm} onChange={(e) => handleInputChange('loanTerm', e.target.value)} />
              </div>

              <div className={styles.interestRate}>
                <div className={styles.inputLayout}>
                  <p>Interest Rate</p>
                  <div className={styles.errorWrapper}>
                    <ErrorIcon message={error.interestRate} />
                    <div className={styles.inputWrapper}>
                      <input
                        type="number"
                        placeholder="Enter Interest Rate"
                        value={formData.interestRate}
                        onChange={(e) => handleInputChange('interestRate', e.target.value)}
                      />
                      <span>%</span>
                    </div>
                  </div>
                </div>
                <input type="range" className={styles.rangeInput} min="1" max="30" step="0.1" value={formData.interestRate} onChange={(e) => handleInputChange('interestRate', e.target.value)} />
              </div>
              <button className={styles.calculateButton} onClick={handleCalculate}>
                Calculate
              </button>
            </section>
            <section className={styles.containerRight}>
              <div className={styles.emiResult}>
                <p className={styles.emiTitle}>Equal Monthly Installment (EMI)</p>
                <h2 className={styles.emiAmount}>₹{formatCurrency(emiResult.emi)}</h2>
                <p className={styles.emiYears}>Per Month for {emiResult.forYears} Years</p>
              </div>
              <div className={styles.divider}> </div>
              <div className={styles.resultDetails}>
                <div className={styles.resultItem}>
                  <p className={styles.resultTitle}>Total Interest Payable</p>
                  <h3 className={styles.resultAmount}>₹{formatCurrency(emiResult.totalInterest)}</h3>
                </div>
                <div className={styles.resultItem}>
                  <p className={styles.resultTitle}>Total Payment (Principal + Interest)</p>
                  <h3 className={styles.resultAmount}>₹{formatCurrency(emiResult.totalPayment)}</h3>
                </div>
              </div>
            </section>
          </div>
        </section>
      </section>
    </>
  )
}

export default App
