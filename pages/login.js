import AuthPage from '@/components/website/auth/AuthPage';

export default function LoginPage() {
  return <AuthPage defaultPanel="login" />;
}

LoginPage.getLayout = function getLayout(page) {
  return page;
};
