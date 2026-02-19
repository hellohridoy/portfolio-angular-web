import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceAssigningComponent } from './resource-assigning.component';

describe('ResourceAssigningComponent', () => {
  let component: ResourceAssigningComponent;
  let fixture: ComponentFixture<ResourceAssigningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResourceAssigningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResourceAssigningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
