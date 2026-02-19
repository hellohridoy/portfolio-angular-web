import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectCrTableViewComponent } from './project-cr-table-view.component';

describe('ProjectCrTableViewComponent', () => {
  let component: ProjectCrTableViewComponent;
  let fixture: ComponentFixture<ProjectCrTableViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCrTableViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectCrTableViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
