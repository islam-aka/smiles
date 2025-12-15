import React, { useEffect, useRef, useState } from 'react'
import cls from './LoadableImage.module.scss'
import useOnScreen from '../../utils/useOnScreen';

export interface ILoadableImage {
  src: string;
  alt?: string;
}
const LoadableImage = (props: ILoadableImage) => {
  const { src, alt = '', } = props
  const [isLoaded, setIsLoaded] = useState(false)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const isVisible = useOnScreen(containerRef);

  useEffect(() => {
    if (!isVisible || isLoaded) {
      return;
    }
    if (imageRef.current) {
      imageRef.current.onload = () => {
        setIsLoaded(true)
      }
    }
  }, [isVisible, isLoaded])
  
  return (
    <div ref={containerRef} className={cls.container} >
      {(isVisible || isLoaded) && (<img ref={imageRef} className={cls.image} src={src} alt={alt} loading="lazy"/>)}
    </div>
  )
}

export default LoadableImage