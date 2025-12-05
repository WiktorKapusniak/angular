import { Component, OnInit } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { exhaustMap, fromEvent, interval, map, take, tap, toArray } from 'rxjs';

@Component({
  selector: 'app-random-number',
  imports: [],
  templateUrl: './random-number.component.html',
  styleUrl: './random-number.component.scss',
})
export class RandomNumberComponent implements OnInit {
  generateRandomNumber(): number {
    return Math.floor(Math.random() * 100) + 1;
  }
  ngOnInit() {
    this.test();
  }

  test(): void {
    interval(1000)
      .pipe(
        take(5),
        map(() => this.generateRandomNumber()),
        tap((value) => console.log('Wylosowana liczba:', value)),
        toArray(),
        tap((res) => console.log(res))
      )
      .subscribe();
  }
}
