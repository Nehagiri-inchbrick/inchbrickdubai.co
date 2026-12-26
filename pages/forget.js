import AuthPage from '@/components/website/auth/AuthPage';
import Website from './layouts/website';

export default function ForgetPage() {
  return <AuthPage defaultPanel="forget" />;
}

ForgetPage.getLayout = function getLayout(page) {
  return (
    <Website meta={{ title: 'Forgot Password | Inch & Brick Realty', slug: 'forget' }}>
      {page}
    </Website>
  );
};
