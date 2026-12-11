import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WomenGiftsComponent } from './women-gifts.component';

describe('WomenGiftsComponent', () => {
  let component: WomenGiftsComponent;
  let fixture: ComponentFixture<WomenGiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WomenGiftsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WomenGiftsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
