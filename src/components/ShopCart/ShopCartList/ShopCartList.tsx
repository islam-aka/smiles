import ShopCartItem from '../ShopCartItem/ShopCartItem';
import cls from './ShopCartList.module.scss';
import { updateCartItemQuantity } from '@/redux/ShopCartState/ShopCartStateSlice';
import { updateMerchItemQuantity } from '@/redux/Merch/MerchSlice';

export default function ShopCartList({ product }: any) {
  return (
    <ul className={cls['shopcart-list']}>
      {product &&
        product.map((item: any, index: number) => (
          <ShopCartItem
            change={item.change}
            food={item}
            updateItemQuantity={item.slug === 'merch' ? updateMerchItemQuantity : updateCartItemQuantity}
            index={index}
            id={item.id}
            key={index}
            image={item.image}
            title={item.title}
            ml={item.ml}
            gram={item.gram}
            quantity={Number(item.quantity)}
            cost={item.price}
            slug={item.slug}
            frontChangeItems={item.frontChangeItems}
          />
        ))}
    </ul>
  );
}
