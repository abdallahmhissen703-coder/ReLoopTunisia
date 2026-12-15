import { TestBed } from '@angular/core/testing';
import { RepairRequest } from './repair-request';

describe('RepairRequest', () => {
  let service: RepairRequest;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RepairRequest);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
