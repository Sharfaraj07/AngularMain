import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Person, PeopleResponse, PersonResponse } from '../models/person.model';

@Injectable({
    providedIn: 'root'
})
export class PeopleService {
    private apiUrl = '/api/users';
    private useMockData = true; // Set to false when API is accessible

    // Mock data
    private mockPeople: Person[] = [
        {
            id: 1,
            email: 'george.bluth@reqres.in',
            first_name: 'George',
            last_name: 'Bluth',
            avatar: 'https://reqres.in/img/faces/1-image.jpg'
        },
        {
            id: 2,
            email: 'janet.weaver@reqres.in',
            first_name: 'Janet',
            last_name: 'Weaver',
            avatar: 'https://reqres.in/img/faces/2-image.jpg'
        },
        {
            id: 3,
            email: 'emma.wong@reqres.in',
            first_name: 'Emma',
            last_name: 'Wong',
            avatar: 'https://reqres.in/img/faces/3-image.jpg'
        },
        {
            id: 4,
            email: 'eve.holt@reqres.in',
            first_name: 'Eve',
            last_name: 'Holt',
            avatar: 'https://reqres.in/img/faces/4-image.jpg'
        },
        {
            id: 5,
            email: 'charles.morris@reqres.in',
            first_name: 'Charles',
            last_name: 'Morris',
            avatar: 'https://reqres.in/img/faces/5-image.jpg'
        },
        {
            id: 6,
            email: 'tracey.ramos@reqres.in',
            first_name: 'Tracey',
            last_name: 'Ramos',
            avatar: 'https://reqres.in/img/faces/6-image.jpg'
        }
    ];

    constructor(private http: HttpClient) { }

    /**
     * Get list of people
     */
    getPeople(): Observable<PeopleResponse> {
        if (this.useMockData) {
            const mockResponse: PeopleResponse = {
                page: 1,
                per_page: 6,
                total: 12,
                total_pages: 2,
                data: this.mockPeople
            };
            return of(mockResponse).pipe(delay(500)); // Simulate network delay
        }
        return this.http.get<PeopleResponse>(this.apiUrl);
    }

    /**
     * Get a single person by ID
     */
    getPerson(id: number): Observable<PersonResponse> {
        if (this.useMockData) {
            const person = this.mockPeople.find(p => p.id === id);
            if (person) {
                const mockResponse: PersonResponse = {
                    data: person
                };
                return of(mockResponse).pipe(delay(300));
            }
            // If person not found, still return a mock response
            const mockResponse: PersonResponse = {
                data: this.mockPeople[0]
            };
            return of(mockResponse).pipe(delay(300));
        }
        return this.http.get<PersonResponse>(`${this.apiUrl}/${id}`);
    }

    /**
     * Update a person
     */
    updatePerson(id: number, person: Partial<Person>): Observable<Person> {
        if (this.useMockData) {
            // Find and update the mock person
            const index = this.mockPeople.findIndex(p => p.id === id);
            if (index !== -1) {
                this.mockPeople[index] = { ...this.mockPeople[index], ...person };
                return of(this.mockPeople[index]).pipe(delay(500));
            }
            return of({ id, ...person } as Person).pipe(delay(500));
        }
        return this.http.put<Person>(`${this.apiUrl}/${id}`, person);
    }

    /**
     * Delete a person
     */
    deletePerson(id: number): Observable<any> {
        if (this.useMockData) {
            // Remove from mock data
            const index = this.mockPeople.findIndex(p => p.id === id);
            if (index !== -1) {
                this.mockPeople.splice(index, 1);
            }
            return of({}).pipe(delay(500));
        }
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
