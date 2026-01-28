import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PeopleService } from '../../services/people.service';
import { Person } from '../../models/person.model';

@Component({
    selector: 'app-person-delete',
    templateUrl: './person-delete.component.html',
    styleUrls: ['./person-delete.component.css']
})
export class PersonDeleteComponent implements OnInit {
    personId: number;
    person: Person;
    loading = true;
    deleting = false;
    error = '';

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private peopleService: PeopleService
    ) { }

    ngOnInit() {
        this.personId = +this.route.snapshot.paramMap.get('id');
        this.loadPerson();
    }

    loadPerson() {
        this.loading = true;
        this.peopleService.getPerson(this.personId).subscribe(
            response => {
                this.person = response.data;
                this.loading = false;
            },
            error => {
                this.error = 'Failed to load person details. Please try again.';
                this.loading = false;
                console.error('Error loading person:', error);
            }
        );
    }

    confirmDelete() {
        this.deleting = true;
        this.error = '';

        this.peopleService.deletePerson(this.personId).subscribe(
            response => {
                // Successfully deleted
                setTimeout(() => {
                    this.router.navigate(['/people']);
                }, 1000);
            },
            error => {
                this.error = 'Failed to delete person. Please try again.';
                this.deleting = false;
                console.error('Error deleting person:', error);
            }
        );
    }

    cancel() {
        this.router.navigate(['/people']);
    }
}
