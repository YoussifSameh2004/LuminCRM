import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { logout, setCredentials } from "../features/auth/slice";
import { fetchMe } from "../features/auth/api";

export function useAuth() {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  useEffect(() => {
    const ensureUserLoaded = async () => {
      if (!auth.user && auth.accessToken) {
        try {
          const res = await fetchMe();
          dispatch(
            setCredentials({
              user: res.data.user,
              accessToken: auth.accessToken,
            })
          );
        } catch (e) {
          console.error("useAuth: fetchMe failed", e);
          dispatch(logout());
        }
      }
    };
    ensureUserLoaded();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ...auth, logout: handleLogout };
}
