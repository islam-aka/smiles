import cl from 'classnames';
import cls from './ModalBlock.module.scss';

type Modal = {
  classname: string;
  titleFontSize: number;
  title: string;
  children?: any;
};

export default function ModalBlock({ title, classname, titleFontSize, children }: Modal) {
  return (
    <div className={cl(cls.modal, cls['modal__' + classname])}>
      <h3 className={cls['modal__title']} style={{ fontSize: titleFontSize }}>
        {title}
      </h3>
      <div className={cls['modal__content']}>{children}</div>
    </div>
  );
}
