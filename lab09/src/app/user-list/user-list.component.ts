import { Component, OnInit } from '@angular/core';
import { forkJoin, map, Observable, Subscription } from 'rxjs';
import { v4 as uuid } from 'uuid';
@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  protected userList: any = undefined;
  sub!: Subscription;

  generateRandomNumber(): number {
    return Math.floor(Math.random() * 2000) + 1;
  }
  ngOnInit(): void {
    this.sub = forkJoin([this.getAdult(), this.getChild()])
      .pipe(
        map(([adults, children]) => {
          const combined = [...adults, ...children];

          return combined.map((person) => ({
            id: person.id,
            name: person.name,
            surname: person.surname,
          }));
        })
      )
      .subscribe((res) => {
        this.userList = res;
        console.log(res);
      });
    console.log('sub', this.sub);
  }

  getAdult(): Observable<any> {
    return new Observable((sub) => {
      const randomTime = this.generateRandomNumber();
      console.log(randomTime);
      setTimeout(() => {
        const child1 = {
          id: uuid(),
          name: 'Tom',
          surname: 'Brown',
        };
        const child2 = {
          id: uuid(),
          name: 'Lucy',
          surname: 'Davis',
        };
        const child3 = {
          id: uuid(),
          name: 'Emma',
          surname: 'Wilson',
        };
        const childList = [child1, child2, child3];
        sub.next(childList);
        sub.complete();
      }, randomTime);
    });
  }
  getChild(): Observable<any> {
    return new Observable((sub) => {
      const randomTime = this.generateRandomNumber();
      console.log(randomTime);
      setTimeout(() => {
        const adult1 = {
          id: uuid(),
          name: 'John',
          surname: 'Doe',
          profession: 'Developer',
        };
        const adult2 = {
          id: uuid(),
          name: 'Jane',
          surname: 'Smith',
          profession: 'Designer',
        };
        const adult3 = {
          id: uuid(),
          name: 'Alice',
          surname: 'Johnson',
          profession: 'Manager',
        };
        const adultList = [adult1, adult2, adult3];
        sub.next(adultList);
        sub.complete();
      }, randomTime);
    });
  }
}
