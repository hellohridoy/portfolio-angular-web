import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientInformationCardComponent } from './client-information-card.component';

describe('ClientInformationCardComponent', () => {
  let component: ClientInformationCardComponent;
  let fixture: ComponentFixture<ClientInformationCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientInformationCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientInformationCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
