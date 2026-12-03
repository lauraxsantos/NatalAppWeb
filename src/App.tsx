import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth";
import { Header, Loading, Snow } from "./components";
import { FormCard, Screen, Wrap } from "./styles";
import AuthPage from "./pages/AuthPage";
import SetupPage from "./pages/SetupPage";
import HomePage from "./pages/HomePage";
import GroupPage from "./pages/GroupPage";
import WishlistPage from "./pages/WishlistPage";
import ResultPage from "./pages/ResultPage";

export default function App() {
  const { session, profile, loading } = useAuth();
  let content;

  if (loading)
    content = (
      <Screen>
        <Loading />
      </Screen>
    );
  else if (!session) content = <AuthPage />;
  else if (!profile?.name?.trim())
    content = (
      <Screen>
        <FormCard>
          <SetupPage />
        </FormCard>
      </Screen>
    );
  else
    content = (
      <>
        <Header />
        <Wrap>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/:id" element={<GroupPage />} />
            <Route path="/:id/lista" element={<WishlistPage />} />
            <Route path="/:id/resultado" element={<ResultPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Wrap>
      </>
    );

  return (
    <>
      <Snow />
      {content}
    </>
  );
}
