import { useEffect } from "react";
import ProfileNotification from "./ProfileNotification";
import { deleteNotificationAll } from "@/redux/Profile/ProfileUpdateSlice";
import cls from "./ProfileNotification.module.scss";
import { useAppDispatch, useAppSelector } from "@/hooks/useSelectors";

const ProfileNotificationContainer = () => {
  const dispatch = useAppDispatch();
  const notification = useAppSelector(
    (state) => state?.profileUpdate.notificationWS
  );

  useEffect(() => {
    const handleScroll = () => {
      if (notification.length > 0) {
        setTimeout(() => {
          dispatch(deleteNotificationAll());
        }, 1200);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [notification, window.location.pathname]);

  return (
    <div className={cls.container}>
      {notification.map((item, index) => (
        <ProfileNotification key={index} notification={item} index={index} />
      ))}
    </div>
  );
};

export default ProfileNotificationContainer;
