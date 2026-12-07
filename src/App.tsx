import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LibraryLayout } from './components/LibraryLayout';
import { HomePage } from './pages/HomePage';
import { PeriodDetailPage } from './pages/PeriodDetailPage';
import { ArticleReaderPage } from './pages/ArticleReaderPage';
import { TimelinePage } from './pages/TimelinePage';
import { FiguresPage } from './pages/FiguresPage';
import { SearchPage } from './pages/SearchPage';
import { SourcesPage } from './pages/SourcesPage';
import { PersonalLibraryPage } from './pages/PersonalLibraryPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<LibraryLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/giai-doan/:slug" element={<PeriodDetailPage />} />
          <Route path="/bai-viet/:slug" element={<ArticleReaderPage />} />
          <Route path="/dong-thoi-gian" element={<TimelinePage />} />
          <Route path="/nhan-vat" element={<FiguresPage />} />
          <Route path="/nguon-tai-lieu" element={<SourcesPage />} />
          <Route path="/tim-kiem" element={<SearchPage />} />
          <Route path="/tri-thuc" element={<PersonalLibraryPage />} />
          <Route path="/kho-ca-nhan" element={<PersonalLibraryPage />} />
          <Route path="/ho-so" element={<ProfilePage />} />
          <Route path="/cai-dat" element={<SettingsPage />} />
          <Route path="/quan-tri" element={<AdminDashboardPage />} />
          <Route path="/dang-nhap" element={<LoginPage />} />
          <Route path="/dang-ky" element={<RegisterPage />} />
          <Route path="/xac-thuc-email" element={<VerifyEmailPage />} />
          <Route path="/quen-mat-khau" element={<ForgotPasswordPage />} />
          <Route path="/dat-lai-mat-khau" element={<ResetPasswordPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
