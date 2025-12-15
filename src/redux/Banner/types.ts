export interface bannerInfo {
  banners: bannerType[]
  loading: boolean;
}

export interface bannerType {
  id: number | string
  title: string
  description: string
  mobile_image: string
  image: string
  link: string
  food_link: string
  city: string
}

