import { Injectable } from '@angular/core';
import { User } from '../interfaces/User';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class CurrentUserServiceService {
  public user$ = new BehaviorSubject<User>({
    name: '',
    surname: '',
    email: '',
  });
  public alert$ = new Subject<string>();
  newUser(user: User): void {
    this.user$.next(user);
    this.alert$.next('Dane zostały zmienione!');
  }
  getUserObservable(): Observable<User> {
    return this.user$.asObservable();
  }
  getAlertObservable() {
    return this.alert$.asObservable();
  }
}
