import React from 'react';
import cls from './Map.module.scss';
import { t } from 'i18next';

interface IMapInfo {
  messageStatus: number;
  deliveryCost: number;
}

const MapInfo = ({ messageStatus, deliveryCost }: IMapInfo) => {
  return (
    <div className={cls['info']}>
      {messageStatus === 0 && (
        <div className={cls['info-text']}>
          <p>{t('findOutIfWeDeliverToYou')}</p>
        </div>
      )}
      {messageStatus === 1 && (
        <div className={cls['info-green']}>
          <p>
            {t('inTheDeliveryArea')} {deliveryCost}
          </p>
        </div>
      )}
      {messageStatus === 2 && (
        <div className={cls['info-lightRed']}>
          <p>{t('outsideTheDeliveryArea')}</p>
        </div>
      )}
      {messageStatus === 3 && (
        <div className={cls['info-red']}>
          <p>{t('errorAddress')}</p>
        </div>
      )}
      {messageStatus === 4 && (
        <div className={cls['info-red']}>
          <p>{t('errorAddress')}</p>
        </div>
      )}
    </div>
  );
};

export default MapInfo;
