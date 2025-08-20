import { TestBed } from '@angular/core/testing';

import { Empaddcomp } from './empaddcomp';

describe('Empaddcomp', () => {
  let service: Empaddcomp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Empaddcomp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
