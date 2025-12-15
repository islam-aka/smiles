export interface RequestFunc {
  url: string;
  body: null | object;
  type: string;
  auth?: boolean;
}
