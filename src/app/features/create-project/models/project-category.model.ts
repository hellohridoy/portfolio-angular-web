export interface ProjectCategoryApiResponse {
  data: ProjectCategoryModel[];
  meta: any;
  links: any;
}

export interface ProjectCategoryModel {
  id: number;
  name: string;
}
