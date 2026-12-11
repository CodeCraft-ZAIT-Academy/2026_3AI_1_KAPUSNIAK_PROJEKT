import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BirthdayGiftsComponent } from './birthday-gifts.component';

describe('BirthdayGiftsComponent', () => {
  let component: BirthdayGiftsComponent;
  let fixture: ComponentFixture<BirthdayGiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BirthdayGiftsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BirthdayGiftsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
