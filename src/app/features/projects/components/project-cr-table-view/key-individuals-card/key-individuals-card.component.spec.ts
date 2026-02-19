import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyIndividualsCardComponent } from './key-individuals-card.component';

describe('KeyIndividualsCardComponent', () => {
  let component: KeyIndividualsCardComponent;
  let fixture: ComponentFixture<KeyIndividualsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyIndividualsCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KeyIndividualsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
