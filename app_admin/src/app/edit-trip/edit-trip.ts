import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  editForm: FormGroup;
  submitted = false;
  message = '';
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router,
    private changeDetector: ChangeDetectorRef
  ) {
    this.editForm = this.formBuilder.group({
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

  ngOnInit(): void {
    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') || '';

    if (this.tripCode) {
      this.loadTrip();
    }
  }

  private loadTrip(): void {
    this.tripDataService
      .getTrip(this.tripCode)
      .subscribe({
        next: (trip: Trip) => {
          this.editForm.patchValue({
            code: trip.code,
            name: trip.name,
            length: trip.length,
            start: this.formatDate(trip.start),
            resort: trip.resort,
            perPerson: trip.perPerson,
            image: trip.image,
            description: trip.description
          });

          this.changeDetector.detectChanges();
        },

        error: (error) => {
          console.error('Error loading trip:', error);
          this.message = 'Unable to load the selected trip.';
        }
      });
  }

  private formatDate(value: string): string {
    if (!value) {
      return '';
    }

    return value.substring(0, 10);
  }

  onSubmit(): void {
    this.submitted = true;

    console.log('Update Trip clicked');
    console.log('Form value:', this.editForm.value);
    console.log('Form valid:', this.editForm.valid);

    if (this.editForm.invalid) {
      this.message = 'Please complete every field.';
      return;
    }

    const updatedTrip =
      this.editForm.value as Trip;

    this.tripDataService
      .updateTrip(updatedTrip)
      .subscribe({
        next: (trip) => {
          console.log(
            'Trip successfully updated:',
            trip
          );

          this.router.navigate(['/']);
        },

        error: (error) => {
          console.error(
            'Error updating trip:',
            error
          );

          this.message =
            'There was an error updating the trip.';
        }
      });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  get f() {
    return this.editForm.controls;
  }
}