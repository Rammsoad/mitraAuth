import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { msalInstance } from './auth-config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Login con Microsoft</h1>

    <div *ngIf="!isLoggedIn">
      <button (click)="login()">Login</button>
    </div>

    <div *ngIf="isLoggedIn">
      <p>Bienvenido!</p>
      <button (click)="logout()">Logout</button>
    </div>
  `
})
export class AppComponent implements OnInit {

  isLoggedIn = false;

  async ngOnInit() {
    await msalInstance.initialize();

    const response = await msalInstance.handleRedirectPromise();

    if (response) {
      console.log("Login exitoso");

      this.isLoggedIn = true;

      const accounts = msalInstance.getAllAccounts();

      const tokenResponse = await msalInstance.acquireTokenSilent({
        scopes: ['api://[CLIENT_ID]/access_as_user'],
        account: accounts[0]
      });

      console.log("TOKEN:", tokenResponse.accessToken);

      this.callBackend(tokenResponse.accessToken);
    }
  }

  async login() {
    await msalInstance.initialize();

    msalInstance.loginRedirect({
      scopes: ['api://[CLIENT_ID]/access_as_user'],
      prompt: 'select_account'
    });
  }

  logout() {
    msalInstance.logoutRedirect();
  }

  async callBackend(token: string) {
    try {
      const response = await fetch('http://localhost:8080/api/private', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.text();

      console.log("Respuesta backend:", data);

    } catch (error) {
      console.error("Error llamando backend:", error);
    }
  }
}