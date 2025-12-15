import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import cn from "classnames";
import { useTranslation } from "react-i18next";
import cls from "./Logout.module.scss";
import { RootState, TypedDispatch } from "@/redux/store";
import { logoutUser } from "@/redux/User/action";
import {
  setMenuOpen,
  setUserAuth,
} from "@/redux/User/UserSlice";
import { setTypeModal } from "@/redux/Modals/Modals";

function Logout() {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch<TypedDispatch>();
  const userPhone = useSelector(
    (state: RootState) => state.user.user.phone_number
  );
  const handleLogoutClose = () => {
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
  };

  const handleLogout = () => {
    dispatch(logoutUser({ phone_number: userPhone }));
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
    navigate("/");
    dispatch(setMenuOpen(false));
    dispatch(setUserAuth(false));

    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i];
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;";
      document.cookie =
        name + "=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    }
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className={cls.logout}>
      <h3 className={cls["logout__title"]}>
        {t("profile.AreYouLeavingAlready")}
      </h3>
      <div className={cls["logout__buttons"]}>
        <button
          className={cn(cls["logout__button"], cls.rounded)}
          onClick={handleLogout}
        >
          {t("yes")}
        </button>
        <button className={cls["logout__button"]} onClick={handleLogoutClose}>
          {t("no")}
        </button>
      </div>
    </div>
  );
}

export default Logout;
