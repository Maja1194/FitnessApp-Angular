import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcitivateAccountComponent } from './acitivate-account.component';

describe('AcitivateAccountComponent', () => {
  let component: AcitivateAccountComponent;
  let fixture: ComponentFixture<AcitivateAccountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcitivateAccountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcitivateAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
