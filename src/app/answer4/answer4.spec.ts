import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Answer4 } from './answer4';

describe('Answer4', () => {
  let component: Answer4;
  let fixture: ComponentFixture<Answer4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Answer4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Answer4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
