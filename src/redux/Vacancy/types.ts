export interface VacancyType {
  title: string;
  description: string;
  restaurant: string;
  city: string;
  partner_email: string;
  vacancy_email: string;
  partner_number: string;
  id: number | string;
}
export interface VacancyInfo {
  vacancies: VacancyType[];
  loading: boolean;
}
