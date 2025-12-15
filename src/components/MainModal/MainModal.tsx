import cls from "./MainModal.module.scss";
import { ReactElement, SyntheticEvent } from "react";
export interface PropsModal {
  children: string | JSX.Element | JSX.Element[] | (() => JSX.Element) | ReactElement | null
  open: boolean;
  setOpen: () => void;
}
function MainModal({ children, setOpen, open }: PropsModal) {
  const handleOnClose = (event: SyntheticEvent) => {

    event.stopPropagation();
    setOpen();
  };
  const handleOnCloseByProp = (event: SyntheticEvent) => {
    event.stopPropagation();
    setOpen();
  };
  return (
    <>
      {open && (
        <div
          className={cls.MainModalBLock}
          onClick={(event) => handleOnCloseByProp(event)}
        >
          <div className={cls.MainModal}>
            <button
              className={cls.btnClose}
              onClick={(event) => handleOnClose(event)}
            ></button>
            <div
              className={cls.modalContentContainer}
              onClick={(event) => event.stopPropagation()}
            >
              <>{children}</>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MainModal;
