import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllocationUpdateComponent } from './allocation-update.component';

describe('AllocationUpdateComponent', () => {
  let component: AllocationUpdateComponent;
  let fixture: ComponentFixture<AllocationUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllocationUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllocationUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
