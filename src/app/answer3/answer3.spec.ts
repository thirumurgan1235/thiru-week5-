import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Answer3 } from './answer3';

describe('Answer3', () => {
  let component: Answer3;
  let fixture: ComponentFixture<Answer3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Answer3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Answer3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
