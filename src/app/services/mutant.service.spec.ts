import { TestBed } from '@angular/core/testing';

import { MutantService } from './mutant.service';

describe('MutantService', () => {
  let service: MutantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MutantService);
  });

  it('should return true for mutant DNA', () => {
    const dna = [
      'ATGCGA',
      'CAGTGC',
      'TTATGT',
      'AGAAGG',
      'CCCCTA',
      'TCACTG'
    ];

    expect(service.isMutant(dna)).toBeTrue();
  });

  it('should return false for non-mutant DNA', () => {
    const dna = [
      'ATGCGA',
      'CAGTAC',
      'TTATGT',
      'AGAAGG',
      'CACCTA',
      'TCACTG'
    ];

    expect(service.isMutant(dna)).toBeFalse();
  });

  it('should throw error for invalid characters', () => {
    const dna = [
      'ATGCGA',
      'CAGXGC',
      'TTATGT',
      'AGAAGG',
      'CCCCTA',
      'TCACTG'
    ];

    expect(() => service.isMutant(dna)).toThrow();
  });
});
