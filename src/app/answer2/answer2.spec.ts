import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Answer2 } from './answer2';

describe('Answer2', () => {
  let component: Answer2;
  let fixture: ComponentFixture<Answer2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Answer2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Answer2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
