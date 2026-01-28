import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PeopleService } from '../../services/people.service';
import { Person } from '../../models/person.model';

@Component({
    selector: 'app-person-edit',
    templateUrl: './person-edit.component.html',
    styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
    editForm: FormGroup;
    personId: number;
    person: Person;
    loading = true;
    submitting = false;
    error = '';
    success = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private formBuilder: FormBuilder,
        private peopleService: PeopleService
    ) {
        this.editForm = this.formBuilder.group({
            first_name: ['', Validators.required],
            last_name: ['', Validators.required]
        });
    }

    ngOnInit() {
        this.personId = +this.route.snapshot.paramMap.get('id');
        this.loadPerson();
    }

    loadPerson() {
        this.loading = true;
        this.peopleService.getPerson(this.personId).subscribe(
            response => {
                this.person = response.data;
                this.editForm.patchValue({
                    first_name: this.person.first_name,
                    last_name: this.person.last_name
                });
                this.loading = false;
            },
            error => {
                this.error = 'Failed to load person details. Please try again.';
                this.loading = false;
                console.error('Error loading person:', error);
            }
        );
    }

    onSubmit() {
        if (this.editForm.invalid) {
            return;
        }

        this.submitting = true;
        this.error = '';

        const updatedPerson = {
            first_name: this.editForm.value.first_name,
            last_name: this.editForm.value.last_name
        };

        this.peopleService.updatePerson(this.personId, updatedPerson).subscribe(
            response => {
                this.success = true;
                this.submitting = false;
                setTimeout(() => {
                    this.router.navigate(['/people']);
                }, 1500);
            },
            error => {
                this.error = 'Failed to update person. Please try again.';
                this.submitting = false;
                console.error('Error updating person:', error);
            }
        );
    }

    cancel() {
        this.router.navigate(['/people']);
    }
}
