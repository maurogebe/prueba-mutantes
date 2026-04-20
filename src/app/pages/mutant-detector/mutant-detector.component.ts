import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MutantService } from '../../services/mutant.service';

@Component({
  selector: 'app-mutant-detector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mutant-detector.component.html',
  styleUrl: './mutant-detector.component.css'
})
export class MutantDetectorComponent {
dnaInput = `ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA
TCACTG`;

  result: boolean | null = null;
  errorMessage = '';

  constructor(private mutantService: MutantService) {}

  validateDna(): void {
    this.result = null;
    this.errorMessage = '';

    try {
      const dna = this.dnaInput
        .split('\n')
        .map(line => line.trim().toUpperCase())
        .filter(line => line.length > 0);

      this.result = this.mutantService.isMutant(dna);
    } catch (error) {
      this.errorMessage =
        error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
    }
  }

  loadExample(): void {
    this.dnaInput = `ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA
TCACTG`;
    this.result = null;
    this.errorMessage = '';
  }

  clear(): void {
    this.dnaInput = '';
    this.result = null;
    this.errorMessage = '';
  }
}
