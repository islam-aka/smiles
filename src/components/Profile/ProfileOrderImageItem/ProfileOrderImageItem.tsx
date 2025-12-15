import cls from './ProfileOrderImageItem.module.scss';
import LoadableImage from '../../LoadableImage/LoadableImage';

export default function ProfileOrderImageItem({ image }: { image: string }) {
  return (
    <div className={cls['image-item']}>
      <LoadableImage src={image} alt={image} />
    </div>
  );
}
