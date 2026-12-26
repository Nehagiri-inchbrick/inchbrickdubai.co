import AuthPage from '@/components/website/auth/AuthPage';
import Website from './layouts/website';

export default function SignupPage() {
  return <AuthPage defaultPanel="signup" />;
}

SignupPage.getLayout = function getLayout(page) {
  return (
    <Website meta={{ title: 'Sign Up | Inch & Brick Realty', slug: 'signup' }}>
      {page}
    </Website>
  );
};
