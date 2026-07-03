import { TestBed } from '@angular/core/testing';

import { FordService } from './ford.service';

describe('FordService', () => {
  let service: FordService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FordService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
