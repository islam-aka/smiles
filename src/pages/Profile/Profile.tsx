import { useEffect, useState } from 'react';
import cn from 'classnames';
import { useNavigate } from 'react-router-dom';
import ProfileOrderTabs from '@/components/Profile/ProfileOrderTabs/ProfileOrderTabs';
import cls from './Profile.module.scss';
import { getBonus, getProfile } from '@/redux/Profile/action';
import { setBonus, setUserProfile } from '@/redux/Profile/ProfileUpdateSlice';
import AuthLayout from '@/layout/Layout/AuthLayout';
import { useAppDispatch } from '@/hooks/useSelectors';

function Profile() {
  const dispatch = useAppDispatch();
  const [userCheck, setUserCheck] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('user') !== null) {
      const user = JSON.parse(localStorage.getItem('user') || '');
      dispatch(getProfile({ itemId: user.id }))
        .unwrap()
        .then((result: any) => {
          dispatch(setUserProfile(result.data));
        });
      dispatch(getBonus())
        .unwrap()
        .then((result) => {
          dispatch(setBonus(result.data));
        });
      setUserCheck(true);
    } else {
      navigate('/');
      window.location.reload();
    }
  }, [dispatch]);

  return <div className={cn('container', cls.profile)}>{userCheck && <ProfileOrderTabs />}</div>;
}

const ProfilePage = AuthLayout(Profile);
export default ProfilePage;
