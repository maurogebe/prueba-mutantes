import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MutantService {

  private readonly VALID_CHARS = new Set(['A', 'T', 'C', 'G']);
  private readonly SEQUENCE_LENGTH = 4;
  private readonly REQUIRED_MATCHES = 2;

  isMutant(dna: string[]): boolean {
    this.validateDna(dna);

    const size = dna.length;
    let matches = 0;

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const currentChar = dna[row][col];

        if (
          this.hasSequence(dna, row, col, 0, 1, currentChar) ||
          this.hasSequence(dna, row, col, 1, 0, currentChar) ||
          this.hasSequence(dna, row, col, 1, 1, currentChar) ||
          this.hasSequence(dna, row, col, 1, -1, currentChar)
        ) {
          matches++;

          if (matches >= this.REQUIRED_MATCHES) {
            return true;
          }
        }
      }
    }

    return false;
  }

  private hasSequence(
    dna: string[],
    row: number,
    col: number,
    rowStep: number,
    colStep: number,
    char: string
  ): boolean {
    const size = dna.length;

    for (let i = 1; i < this.SEQUENCE_LENGTH; i++) {
      const newRow = row + rowStep * i;
      const newCol = col + colStep * i;

      if (
        newRow < 0 ||
        newRow >= size ||
        newCol < 0 ||
        newCol >= size ||
        dna[newRow][newCol] !== char
      ) {
        return false;
      }
    }

    return true;
  }

  private validateDna(dna: string[]): void {
    if (!Array.isArray(dna) || dna.length === 0) {
      throw new Error('El ADN debe ser un arreglo no vacío.');
    }

    const size = dna.length;

    for (const row of dna) {
      if (typeof row !== 'string' || row.length !== size) {
        throw new Error('El ADN debe ser una matriz NxN.');
      }

      for (const char of row) {
        if (!this.VALID_CHARS.has(char)) {
          throw new Error('El ADN solo puede contener A, T, C, G.');
        }
      }
    }
  }
}
