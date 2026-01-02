import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { GeminiResponse } from '../models/gemini-response.model';
import { map } from 'rxjs/operators';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private http = inject(HttpClient);
  private apiUrl = environment.geminiApiUrl;
  private apiKey = environment.geminiApiKey;

  sendMessage(prompt: string): Observable<string> {
    const url = `${this.apiUrl}?key=${this.apiKey}`;

    const body = {
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    };
      return this.http.post<GeminiResponse>(url, body).pipe(
      map(response => {
        return response.candidates[0].content.parts[0].text;
      }),
      catchError(error =>{
        if(error.status === 429){
          console.error("Limite de quota atteinte pour l'API Gemini");
          return throwError(()=> "Limite de quota atteinte pour l'API Gemini");
        } else{
          console.error("Erreur lors de la communication avec l'api", error);
          return throwError(()=> "Erreur de communication avec l'API")
        }
      })
    );  }
}
