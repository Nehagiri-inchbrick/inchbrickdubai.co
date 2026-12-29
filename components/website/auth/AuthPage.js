import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Form, Formik, Field, ErrorMessage } from 'formik';
import { LoginSchema } from '@/schema/LoginSchema';
import { SignUpSchema } from '@/schema/SignUpSchema';
import { ForgetSchema } from '@/schema/ForgetSchema';
import * as Yup from 'yup';
import API_URLS from '@/config/apiconfig';
import { useAuth } from '@/helper/Auth';
import { mobileInput } from '@/helper/Helper';
import styles from '@/styles/LoginPage.module.css';

const BrandMark = () => (
  <div className={styles.logoArea}>
    <div className={styles.brandMark} aria-hidden="true">
      {/* Dubai skyline silhouette */}
      <svg viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg" style={{color:'#c5a059'}}>
        {/* Burj Khalifa */}
        <rect x="56" y="2" width="4" height="40" fill="currentColor" opacity="0.9" rx="1"/>
        <rect x="54" y="10" width="8" height="4" fill="currentColor" opacity="0.7" rx="0.5"/>
        <rect x="52" y="18" width="12" height="3" fill="currentColor" opacity="0.65" rx="0.5"/>
        <rect x="50" y="24" width="16" height="3" fill="currentColor" opacity="0.6" rx="0.5"/>
        {/* Tower left-center */}
        <rect x="36" y="16" width="6" height="26" fill="currentColor" opacity="0.75" rx="1"/>
        <rect x="33" y="22" width="12" height="3" fill="currentColor" opacity="0.55" rx="0.5"/>
        {/* Tower right-center */}
        <rect x="76" y="18" width="6" height="24" fill="currentColor" opacity="0.75" rx="1"/>
        <rect x="73" y="24" width="12" height="3" fill="currentColor" opacity="0.55" rx="0.5"/>
        {/* Short buildings left */}
        <rect x="16" y="26" width="10" height="16" fill="currentColor" opacity="0.55" rx="1"/>
        <rect x="26" y="30" width="8" height="12" fill="currentColor" opacity="0.45" rx="1"/>
        {/* Short buildings right */}
        <rect x="84" y="28" width="10" height="14" fill="currentColor" opacity="0.55" rx="1"/>
        <rect x="94" y="32" width="8" height="10" fill="currentColor" opacity="0.45" rx="1"/>
        {/* Horizon base */}
        <line x1="4" y1="42" x2="116" y2="42" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25"/>
      </svg>
    </div>
  </div>
);

const QuickSignupSchema = Yup.object({
  mobile: Yup.string()
    .required('Please enter your mobile number')
    .test('valid-mobile', 'Please enter a valid mobile number', value => {
      const digits = (value || '').replace(/\D/g, '');
      return digits.length >= 7 && digits.length <= 15;
    }),
});

const MobileLoginSchema = Yup.object({
  username: Yup.string()
    .required('Please enter your mobile number')
    .test('valid-mobile', 'Please enter a valid mobile number', value => {
      const digits = (value || '').replace(/\D/g, '');
      return digits.length >= 7 && digits.length <= 15;
    }),
});

// ─── Panel: Login ───────────────────────────────────────────────
const LoginForm = ({ setPanel, initialUsername = '', showSignupPrompt = false }) => {
  const { handleAuth } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [googleAuthNotice, setGoogleAuthNotice] = useState('');
  const [loginNotice, setLoginNotice] = useState('');
  const [loginMethod, setLoginMethod] = useState(initialUsername.includes('@') ? 'email' : 'mobile');
  const [, setDialCode] = useState('+91');

  useEffect(() => {
    return mobileInput('login-mobile', setDialCode);
  }, []);

  const handleGoogleLogin = () => {
    setGoogleAuthNotice('Google sign-in is not configured yet. Please use your email or mobile number.');
  };

  const handleSubmit = async (value, action) => {
    if (loginMethod === 'mobile') {
      setLoginNotice('Mobile OTP sign-in is not available yet. Please use email to sign in.');
      return;
    }

    try {
      const res = await fetch(API_URLS.USER, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...value, username: value.username.trim() }),
      }).then(r => r.json());
      if (res.status === true) {
        action.resetForm();
        handleAuth(res.token);
      } else {
        if (typeof toastr !== 'undefined') toastr.error(res.message);
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className={styles.formCard}>
      <div className={styles.accessHeading}>
        <span>Member access</span>
        <h2>Welcome back</h2>
        <p>Continue where you left off</p>
      </div>

      <Formik
        enableReinitialize
        initialValues={{ username: initialUsername, password: '' }}
        onSubmit={handleSubmit}
        validationSchema={loginMethod === 'mobile' ? MobileLoginSchema : LoginSchema}
      >
        {({ setFieldValue, values }) => (
          <Form
            onKeyDown={event => {
              if (loginMethod === 'mobile' && event.key === 'Enter') {
                event.preventDefault();
                setLoginNotice('Mobile OTP sign-in is not available yet. Please use email to sign in.');
              }
            }}
          >
            <div className={styles.loginMethodToggle} aria-label="Sign in with">
              <button
                type="button"
                className={loginMethod === 'mobile' ? styles.loginMethodActive : styles.loginMethod}
                aria-pressed={loginMethod === 'mobile'}
                onClick={() => {
                  setLoginMethod('mobile');
                  setLoginNotice('');
                  setFieldValue('username', '');
                  setFieldValue('password', '');
                }}
              >
                Mobile
              </button>
              <button
                type="button"
                className={loginMethod === 'email' ? styles.loginMethodActive : styles.loginMethod}
                aria-pressed={loginMethod === 'email'}
                onClick={() => {
                  setLoginMethod('email');
                  setLoginNotice('');
                  setFieldValue('username', '');
                  setFieldValue('password', '');
                }}
              >
                Email
              </button>
            </div>

            <div className={`${styles.inputGroup} ${styles.mobileInputGroup} ${loginMethod === 'mobile' ? '' : styles.hiddenInputGroup}`}>
              <label className={styles.mobileInputLabel} htmlFor="login-mobile">Mobile number</label>
              <Field name="username" id="login-mobile" type="tel" placeholder="Enter mobile number" className={styles.input} />
              <ErrorMessage name="username" component="div" className={styles.errorText} />
            </div>

            <div className={`${styles.inputGroup} ${loginMethod === 'email' ? '' : styles.hiddenInputGroup}`}>
              <i className={`fas fa-envelope ${styles.inputIcon}`} />
              <Field name="username" type="email" placeholder="Email address" className={styles.input} />
              <ErrorMessage name="username" component="div" className={styles.errorText} />
            </div>

            {loginMethod === 'email' ? (
              <>
                <div className={styles.inputGroup}>
                  <i className={`fas fa-lock ${styles.inputIcon}`} />
                  <Field name="password" type={showPass ? 'text' : 'password'} placeholder="Password" className={styles.input} />
                  <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(p => !p)}>
                    <i className={`fas ${showPass ? 'fa-eye-slash' : 'fa-eye'}`} />
                  </button>
                  <ErrorMessage name="password" component="div" className={styles.errorText} />
                </div>

                <div className={styles.forgotRow}>
                  <button type="button" className={styles.forgotLink} onClick={() => setPanel('forget')}>
                    Forgot Password?
                  </button>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <span>Continue to my account</span>
                  <i className="fas fa-arrow-right" />
                </button>
              </>
            ) : (
              values.username.replace(/\D/g, '').length >= 7 &&
              values.username.replace(/\D/g, '').length <= 15 && (
                <>
                  <button type="button" className={`${styles.submitBtn} ${styles.disabledOtpButton}`} disabled>
                    <span>Send OTP</span>
                    <i className="fas fa-comment-dots" />
                  </button>
                  <p className={styles.otpUnavailable}>
                    OTP sign-in is coming soon. Use email to sign in for now.
                  </p>
                </>
              )
            )}

            {loginNotice && <p className={styles.otpUnavailable} role="status">{loginNotice}</p>}

          <div className={styles.authDivider}>or</div>

          <button
            type="button"
            className={styles.googleButton}
            onClick={handleGoogleLogin}
          >
             <svg className={styles.googleIcon} viewBox="0 0 24 24" aria-hidden="true">
               <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.2 3.31v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.09z" />
               <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.85 0-5.27-1.92-6.13-4.5H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
               <path fill="#FBBC05" d="M5.87 14.13A7.24 7.24 0 0 1 5.5 12c0-.74.13-1.45.36-2.13V7.03H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.97l3.69-2.84z" />
               <path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.03l3.68 2.84C6.73 7.28 9.15 5.36 12 5.36z" />
             </svg>
            <span>Continue with Google</span>
          </button>
          {googleAuthNotice && (
            <p className={styles.googleNotice} role="status">{googleAuthNotice}</p>
          )}

          {showSignupPrompt && (
            <div className={styles.signupPrompt}>
              <span>New to Inch &amp; Brick?</span>
              <button type="button" onClick={() => setPanel('quickSignup')}>Sign up</button>
            </div>
          )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

const QuickSignupForm = ({ setPanel, onProceed }) => {
  const [dialCode, setDialCode] = useState('+91');

  useEffect(() => {
    const cleanup = mobileInput('quick-signup-mobile', setDialCode);
    return cleanup;
  }, []);

  return (
    <div className={styles.formCard}>
      <div className={styles.accessHeading}>
        <span>New client</span>
        <h2>Create your account</h2>
        <p>Enter your mobile number to get started</p>
      </div>

      <Formik
        initialValues={{ mobile: '' }}
        onSubmit={({ mobile }) => onProceed(`${dialCode}${mobile.replace(/\D/g, '')}`)}
        validationSchema={QuickSignupSchema}
      >
        <Form>
          <div className={`${styles.inputGroup} ${styles.mobileInputGroup}`}>
            <label className={styles.mobileInputLabel} htmlFor="quick-signup-mobile">
              Mobile No to Register
            </label>
            <Field
              name="mobile"
              id="quick-signup-mobile"
              type="tel"
              placeholder="Enter mobile number"
              className={styles.input}
            />
            <ErrorMessage name="mobile" component="div" className={styles.errorText} />
          </div>

          <button type="submit" className={styles.submitBtn}>
            <span>Proceed to login</span>
            <i className="fas fa-arrow-right" />
          </button>

          <div className={styles.signupPrompt}>
            <button type="button" onClick={() => setPanel('login')}>Back to sign in</button>
          </div>
        </Form>
      </Formik>
      <style jsx global>{`.iti{width:100%!important}.iti__country-list{color:#333!important}`}</style>
    </div>
  );
};

// ─── Panel: Register ────────────────────────────────────────────
const SignupForm = ({ setPanel }) => {
  const { handleAuth } = useAuth();
  const [dialCode, setDialCode] = useState('+91');
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    const cleanup = mobileInput('reg-mobile', setDialCode);
    return cleanup;
  }, []);

  const handleSubmit = async (value, action) => {
    try {
      const res = await fetch(API_URLS.REGISTER_USER, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...value, mobile: `${dialCode}${value.mobile}` }),
      }).then(r => r.json());
      if (res.status === true) {
        action.resetForm();
        handleAuth(res.token);
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className={styles.formCard}>
      <div className={styles.authTabs} aria-label="Account options">
        <button type="button" className={styles.authTab} onClick={() => setPanel('login')}>Sign in</button>
        <button type="button" className={styles.authTabActive}>Create account</button>
      </div>
      <div className={styles.accessHeading}>
        <span>Quick registration</span>
        <h2>Start your search</h2>
        <p>Save properties and get expert guidance</p>
      </div>

      <Formik
        initialValues={{ fullName: '', email: '', mobile: '', password: '' }}
        onSubmit={handleSubmit}
        validationSchema={SignUpSchema}
      >
        <Form className={styles.signupForm}>
          <div className={styles.inputGroup}>
            <i className={`fas fa-user-circle ${styles.inputIcon}`} />
            <Field name="fullName" type="text" placeholder="Full Name" className={styles.input} />
            <ErrorMessage name="fullName" component="div" className={styles.errorText} />
          </div>

          <div className={styles.inputGroup}>
            <i className={`fas fa-envelope ${styles.inputIcon}`} />
            <Field name="email" type="email" placeholder="Email Address" className={styles.input} />
            <ErrorMessage name="email" component="div" className={styles.errorText} />
          </div>

          <div className={styles.inputGroup}>
            <i className={`fas fa-phone-alt ${styles.inputIcon}`} />
            <Field name="mobile" id="reg-mobile" type="text" placeholder="Mobile Number" className={`${styles.input} auth-mobile-input`} />
            <ErrorMessage name="mobile" component="div" className={styles.errorText} />
          </div>

          <div className={styles.inputGroup}>
            <i className={`fas fa-key ${styles.inputIcon}`} />
            <Field name="password" type={showPass ? 'text' : 'password'} placeholder="Strong Password" className={styles.input} />
            <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(p => !p)}>
              <i className={`fas ${showPass ? 'fa-eye-slash' : 'fa-eye'}`} />
            </button>
            <ErrorMessage name="password" component="div" className={styles.errorText} />
          </div>

          <button type="submit" className={styles.submitBtn}>
            <span>Create my account</span>
            <i className="fas fa-arrow-right" />
          </button>

          <div className={styles.footer}>
            Already registered?
            <button type="button" className={styles.footerLink} onClick={() => setPanel('login')}>
              Sign in
            </button>
          </div>
        </Form>
      </Formik>
      <style global jsx>{`.iti{width:100%!important}.auth-mobile-input{padding-left:95px!important}.iti__country-list{color:#333!important}`}</style>
    </div>
  );
};

// ─── Panel: Forgot Password ─────────────────────────────────────
const ForgotForm = ({ setPanel }) => {
  const [sent, setSent] = useState(false);

  const handleSubmit = async (value, action) => {
    try {
      const res = await fetch(API_URLS.FORGET, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value),
      }).then(r => r.json());
      if (res.status === true) {
        localStorage.setItem('fgEmail', res.email);
        setSent(true);
        action.resetForm();
      } else {
        if (typeof toastr !== 'undefined') toastr.error(res.message);
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className={styles.formCard}>
      <h2 className={styles.formTitle}>Reset <span className={styles.goldWord}>Access</span></h2>
      <p className={styles.formSubtitle}>Enter your email or mobile to receive an OTP</p>
      <div className={styles.formDividerRule} />

      {sent ? (
        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <i className="fas fa-check-circle" style={{ fontSize: '2.8rem', color: '#c5a059', marginBottom: '1rem', display: 'block' }} />
          <p style={{ color: '#444', fontWeight: 600 }}>OTP sent! Check your inbox.</p>
          <button type="button" className={styles.submitBtn} style={{ marginTop: '1.5rem' }} onClick={() => setPanel('login')}>
            Back to Login
          </button>
        </div>
      ) : (
        <Formik initialValues={{ username: '' }} onSubmit={handleSubmit} validationSchema={ForgetSchema}>
          <Form>
            <div className={styles.inputGroup}>
              <i className={`fas fa-paper-plane ${styles.inputIcon}`} />
              <Field name="username" type="text" placeholder="Email or Mobile" className={styles.input} />
              <ErrorMessage name="username" component="div" className={styles.errorText} />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Verification Code &nbsp;<i className="fas fa-arrow-right" />
            </button>

            <div className={styles.divider}>OR</div>

            <div className={styles.footer}>
              Wait, I remember!
              <button type="button" className={styles.footerLink} onClick={() => setPanel('login')}>
                Back to Login
              </button>
            </div>
          </Form>
        </Formik>
      )}
    </div>
  );
};

// ─── Left Panel Content by panel type ──────────────────────────
const leftContent = {
  login: {
    tagline: 'Your Dream Property Awaits',
    title: 'Welcome Back',
    subtitle: 'Login to experience luxury living in Dubai',
  },
  signup: {
    tagline: 'Start Your Journey',
    title: 'Join Us Today',
    subtitle: 'Create your account and explore Dubai\'s finest properties',
  },
  forget: {
    tagline: 'Account Recovery',
    title: 'Reset Access',
    subtitle: 'We\'ll help you get back into your account securely',
  },
};

// ─── Main Auth Page ─────────────────────────────────────────────
const AuthPage = ({ defaultPanel = 'login' }) => {
  const router = useRouter();
  const [panel, setPanel] = useState(defaultPanel);
  const [loginUsername, setLoginUsername] = useState('');
  const content = leftContent[panel] || leftContent.login;
  const isLoginPage = defaultPanel === 'login';
  const proceedToLogin = username => {
    setLoginUsername(username);
    setPanel('login');
  };

  const handleSkipToHome = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('skip_login_gate', '1');
      localStorage.setItem('skip_login_gate', '1');
    }
    router.push('/');
  };

  return (
    <div className={`${styles.pageRoot} ${isLoginPage ? styles.loginOnlyPage : ''}`}>
      <div className={styles.bgImage} />
      <div className={styles.bgOverlay} />
      <div className={styles.goldLine} />

      {isLoginPage ? (
        <>
          <header className={styles.loginHeader}>
            <button
              type="button"
              onClick={handleSkipToHome}
              className={styles.loginBrand}
              style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <Image
                src="/images/logo.png"
                alt="Inch & Brick Realty"
                width={211}
                height={48}
                priority
                className={styles.loginBrandLogo}
              />
            </button>
            <button
              type="button"
              onClick={handleSkipToHome}
              className={styles.backToSite}
              style={{ cursor: 'pointer' }}
            >
              Skip to Home Page →
            </button>
          </header>

          <main className={styles.loginMain}>
            <section className={styles.loginIntro}>
              <span className={styles.loginEyebrow}>PRIVATE CLIENT ACCESS</span>
              <h1>Your Dubai property journey, all in one place.</h1>
              <p>
                Sign in to revisit your saved properties, enquiries and client dashboard.
              </p>
              <div className={styles.loginSecurity}>
                <i className="fas fa-lock" aria-hidden="true" />
                <span>Secure access to your account</span>
              </div>
            </section>

            <section className={styles.loginFormColumn} aria-label={panel === 'quickSignup' ? 'Sign up' : 'Sign in'}>
              {panel === 'login' && (
                <LoginForm
                  setPanel={setPanel}
                  initialUsername={loginUsername}
                  showSignupPrompt
                />
              )}
              {panel === 'quickSignup' && <QuickSignupForm setPanel={setPanel} onProceed={proceedToLogin} />}
              {panel === 'signup' && <SignupForm setPanel={setPanel} />}
              {panel === 'forget' && <ForgotForm setPanel={setPanel} />}
            </section>
          </main>

          <footer className={styles.loginFooter}>
            <span>© {new Date().getFullYear()} Inch &amp; Brick Realty</span>
            <span>Secure client access</span>
          </footer>
        </>
      ) : (
        <>
        <div className={styles.leftPanel}>
          <div className={styles.leftContent}>
            <div className={styles.tagline}>{content.tagline}</div>

            <h1 className={styles.leftTitle}>{content.title}</h1>
            <p className={styles.leftSubtitle}>{content.subtitle}</p>

            <div className={styles.features}>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}><i className="fas fa-gem" /></div>
                <div className={styles.featureText}>
                  <h4>Exclusive Properties</h4>
                  <p>Premium &amp; verified listings</p>
                </div>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}><i className="fas fa-shield-alt" /></div>
                <div className={styles.featureText}>
                  <h4>Trusted Platform</h4>
                  <p>Safe &amp; secure transactions</p>
                </div>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}><i className="fas fa-globe" /></div>
                <div className={styles.featureText}>
                  <h4>Global Access</h4>
                  <p>Your next home, worldwide</p>
                </div>
              </div>
            </div>

            <div className={styles.cursiveTag}>
              More Than Property,<br />It&apos;s a Lifestyle
            </div>
          </div>
        </div>

        <div className={styles.rightPanel}>
          {panel === 'login'  && <LoginForm  setPanel={setPanel} />}
          {panel === 'signup' && <SignupForm setPanel={setPanel} />}
          {panel === 'forget' && <ForgotForm setPanel={setPanel} />}
        </div>
        </>
      )}
    </div>
  );
};

export default AuthPage;
