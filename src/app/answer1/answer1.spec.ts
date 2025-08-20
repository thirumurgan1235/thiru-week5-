import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Answer1 } from './answer1';

describe('Answer1', () => {
  let component: Answer1;
  let fixture: ComponentFixture<Answer1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Answer1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Answer1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
