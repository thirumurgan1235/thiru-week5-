import { TestBed } from '@angular/core/testing';

import { Emplistcomp } from './emplistcomp';

describe('Emplistcomp', () => {
  let service: Emplistcomp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Emplistcomp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
