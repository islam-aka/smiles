import { useTranslation } from 'react-i18next';
import cls from './ProfileAddressAdd.module.scss';
import { useAppDispatch } from '@/hooks/useSelectors';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function ProfileAddress() {
  const [t] = useTranslation();
  const dispatch = useAppDispatch()

  const openModalMap = () => {
    dispatch(setTypeModal({ isOpen: true, parameter: 'maps', linkNavigate: '' }));
  }

  return (
    <div className={cls['address']}>
      <button className={cls['address__add']} onClick={() => openModalMap()}>
        <span className={cls['address__add-icon']}></span>
        <span className={cls['address__add-text']}>{t('delivery.addNewAddress')}</span>
      </button>
    </div>
  );
}
