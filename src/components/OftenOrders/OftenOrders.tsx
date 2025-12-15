import { useTranslation } from "react-i18next";
import cls from "./OftenOrders.module.scss";
import LoadableImage from "../LoadableImage/LoadableImage";

export interface OftenOrdersType {
  id: string | number;
  image: string;
  title: string;
  price: string | number | null;
  handleClick: any;
  slug: string;
  gram?: number | null;
  ml?: number | null;
  type?: string;
  index: number;
}

export default function OftenOrders({
  image,
  title,
  price,
  id,
  slug,
  handleClick,
  ml,
  gram,
  type,
  index,
}: OftenOrdersType) {
  const [t] = useTranslation();
  return (
    <>
      {type !== "order" ? (
        <div
          className={cls["often__orders"]}
          onClick={() =>
            handleClick(id, image, price, title, slug, ml, gram, index)
          }
        >
          <div className={cls["often__orders-image"]}>
            <LoadableImage src={image} alt={title} />
          </div>
          <div className={cls["often__orders-info"]}>
            <p className={cls["often__orders-info-cost"]}>{price}</p>
            <p className={cls["often__orders-info-title"]}>{title}</p>
          </div>
        </div>
      ) : (
        <div
          className={cls["often__order"]}
          onClick={() =>
            handleClick(id, image, price, title, slug, ml, gram, index)
          }
        >
          <div className={cls["often__order-image"]}>
            <LoadableImage src={image} alt={title} />
          </div>
          <div className={cls["often__order-info"]}>
            <div>
              <p className={cls["often__order-info-cost"]}>{price}</p>
              <p className={cls["often__order-info-title"]}>{title}</p>
            </div>
            <p className={cls["often__order-info-weight"]}>
              {gram
                ? `${gram} ${t("products.gram")}`
                : `${ml} ${t("products.ml")}`}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
