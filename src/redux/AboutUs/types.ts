
export interface Certificate {
  image: string;
}
export interface IssmileImages {
  image: string;
}
export interface AboutUsContacts {
  id: number
  email: string
  phone_number?: string
}

export interface PositioningType {
  id: number
  title: string
  description: string| null
  image: string| null
  about_us: number
}
export interface AboutType {
  text: string;
  issmile_images: IssmileImages[];
  certificates: Certificate[];
  aboutus_contacts: AboutUsContacts[]
  positioning: PositioningType[]
  write_us: AboutUsContacts[]
}

export interface ProcessesType {
  id: number
  priority: number
  description: string
  image: string
}

export interface AboutUsPageType {
  aboutUs: AboutType;
  aboutUsProcesses: ProcessesType[];
  loading: boolean;
}