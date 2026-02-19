import {Component, Input} from '@angular/core';
import {ProjectConfig} from "./project-config";

@Component({
  selector: 'app-project-category-component',
  standalone:true,
  imports: [],
  templateUrl: './project-category-component.component.html',
  styleUrl: './project-category-component.component.scss'
})
export class ProjectCategoryComponentComponent {
  @Input() project!: ProjectConfig;

  private readonly categoryColors: Record<NonNullable<ProjectConfig['category']>, string> = {
    development: 'bg-blue-500',
    amc: 'bg-yellow-500',
    rnd: 'bg-gray-600',
    support: 'bg-green-500',
    amc_support: 'bg-teal-500'
  };


  getCategoryClass(category: ProjectConfig['category'] | undefined): string {
    return category ? this.categoryColors[category] : 'bg-gray-400';
  }
}
