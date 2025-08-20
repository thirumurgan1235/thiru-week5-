import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Answer7 } from './answer7';

describe('Answer7', () => {
  let component: Answer7;
  let fixture: ComponentFixture<Answer7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Answer7]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Answer7);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
