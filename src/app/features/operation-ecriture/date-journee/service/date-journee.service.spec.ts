import { TestBed } from '@angular/core/testing';

import { DateJourneeService } from './date-journee.service';

describe('DateJourneeService', () => {
  let service: DateJourneeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DateJourneeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
