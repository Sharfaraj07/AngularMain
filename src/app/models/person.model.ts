export interface Person {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    avatar: string;
}

export interface PeopleResponse {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
    data: Person[];
}

export interface PersonResponse {
    data: Person;
}
