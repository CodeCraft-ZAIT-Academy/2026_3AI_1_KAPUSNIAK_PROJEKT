import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenGiftsComponent } from './men-gifts.component';

describe('ManGiftsComponent', () => {
  let component: MenGiftsComponent;
  let fixture: ComponentFixture<MenGiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenGiftsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MenGiftsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
