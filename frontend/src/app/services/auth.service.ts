import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

export interface User {
  id?: number;
  username: string;
  email: string;
  password?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';

  private token: string | null = null;

  constructor(private http: HttpClient) {
    // Por si hay token guardado en localStorage al iniciar la app
    this.token = localStorage.getItem('token');
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, user);
  }

  login(email: string, password: string): Observable<{ token: string, user: User }> {
    return this.http.post<{ token: string, user: User }>(`${this.apiUrl}/login`, { email, password });
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);  // Lo guardamos para la persistencia entre sesiones
  }

  getToken(): string | null {
    return this.token || localStorage.getItem('token');
  }

  getProtected(): Observable<any> {
  const token = this.getToken();
  console.log('Token enviado al protected:', token); 
  if (!token) throw new Error('No token set');

  const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  return this.http.get(`${this.apiUrl}/protected`, { headers });
}


  logout() {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Esto decodifica el JWT y devuelve el email del usuario
  getLoggedUser(): string | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      return decoded.email; // el correo debe coincidir con el campo enviado en el token desde backend
    } catch (e) {
      console.error('Error decodificando token', e);
      return null;
    }
  }
}
