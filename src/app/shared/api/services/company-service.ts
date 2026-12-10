import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CompanyModels } from '../models/company-models';

@Injectable({ 
   providedIn: 'root'
 })

export class CompanyService {

    private http = inject(HttpClient);
    private apiUrl = 'https://jsonplaceholder.typicode.com/users';
    
    // O método apenas prepara a requisição; ela só dispara quando alguém der .subscribe()
    getUsers(): Observable<CompanyModels[]> {
        return this.http.get<CompanyModels[]>(this.apiUrl);
    }

}
