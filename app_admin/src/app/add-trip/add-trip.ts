import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {

  addForm: FormGroup;
  submitted = false;
  message = '';

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripDataService,
    private router: Router
  ) {
    this.addForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.submitted = true;

    console.log('Save Trip clicked');
    console.log('Form value:', this.addForm.value);
    console.log('Form valid:', this.addForm.valid);

    if (this.addForm.invalid) {
      this.message = 'Please complete every field.';
      return;
    }

    const newTrip = this.addForm.value as Trip;

    this.tripDataService.addTrip(newTrip).subscribe({
      next: (trip) => {
        console.log('Trip successfully added:', trip);
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error adding trip:', error);
        this.message = 'There was an error saving the trip.';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}