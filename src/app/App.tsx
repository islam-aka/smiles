import { Outlet, useLocation } from 'react-router-dom';
import cn from 'classnames';
import { useAppSelector } from '@/hooks/useSelectors';
import { ScrollTop } from '@/utils/scrollToTop';
import Loader from '@/components/Loader/Loader';
import './global.scss';
import Layout from '@/layout/Layout/Layout';
import OldName from '@/pages/OldName/OldName';

function App() {
  const { loading } = useAppSelector((state) => state.profileUpdate);
  const location = useLocation()
  const  pathname = location.pathname.split('/').filter(item => item === 'order');

  return (
    <> 
    {window.location.origin === 'https://test.issmile.kz' || window.location.origin === 'https://issmile.kz'?
      <OldName /> 
     :
      <div className={cn('App', pathname[0] === 'order' ? 'bg' : '')}>
        {loading && <Loader />}
        <ScrollTop>
          <Layout>
            <Outlet />
          </Layout>
        </ScrollTop>
      </div>
    }
    </>
  );
}

export { App };
