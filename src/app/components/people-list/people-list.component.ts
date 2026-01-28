import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PeopleService } from '../../services/people.service';
import { Person } from '../../models/person.model';

@Component({
    selector: 'app-people-list',
    templateUrl: './people-list.component.html',
    styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {
    people: Person[] = [];
    loading = true;
    error = '';

    constructor(
        private peopleService: PeopleService,
        private router: Router
    ) { }

    ngOnInit() {
        this.loadPeople();
    }

    loadPeople() {
        this.loading = true;
        this.peopleService.getPeople().subscribe(
            response => {
                this.people = response.data;
                this.loading = false;
            },
            error => {
                this.error = 'Failed to load people. Please try again.';
                this.loading = false;
                console.error('Error loading people:', error);
            }
        );
    }

    editPerson(id: number) {
        this.router.navigate(['/edit', id]);
    }

    deletePerson(id: number) {
        this.router.navigate(['/delete', id]);
    }
}
