import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChristmasGiftsComponent } from './christmas-gifts.component';

describe('ChristmasGiftsComponent', () => {
  let component: ChristmasGiftsComponent;
  let fixture: ComponentFixture<ChristmasGiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChristmasGiftsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChristmasGiftsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
