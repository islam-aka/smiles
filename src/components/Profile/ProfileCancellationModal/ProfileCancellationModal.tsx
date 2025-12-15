import cls from './ProfileCancellationModal.module.scss';
import BorderedButton from '@/components/Buttons/BorderedButton/BorderedButton';
import { useTranslation } from 'react-i18next';
import Button from '@/components/Buttons/Button/Button';
import { useAppDispatch } from '@/hooks/useSelectors';
import { pathOrderCancellation } from '@/redux/OrderCreate/action';
import { setTypeModal } from '@/redux/Modals/Modals';

const ProfileCancellationModal = ({orderId}: {orderId: number}) => {
  const [t] = useTranslation();
	const dispatch = useAppDispatch()

  const orderCancellation = () => {
		onCloseModal()
		dispatch(setTypeModal({ isOpen: true, parameter: 'cancellationDone', linkNavigate: '/' }));
    dispatch(pathOrderCancellation(orderId));
  };

	const onCloseModal = () => {
		dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
	}

  return (
		<div className={cls['cancellationModal']}>
		<h2>{t('info.cancelTheOrder')}</h2>
		<div>
			<BorderedButton
				text={t('yes')}
				maxwidth={194}
				fontsize={18}
				fontweight={700}
				onClick={orderCancellation}
			/>
			<Button
				text={t('no')}
				maxwidth={194}
				fontsize={18}
				fontweight={700}
				handlerClick={() => onCloseModal()}
			/>
		</div>
	</div>
  );
};

export default ProfileCancellationModal;
