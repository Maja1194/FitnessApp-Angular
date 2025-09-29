import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactConsultantComponent } from './contact-consultant.component';

describe('ContactConsultantComponent', () => {
  let component: ContactConsultantComponent;
  let fixture: ComponentFixture<ContactConsultantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactConsultantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactConsultantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
