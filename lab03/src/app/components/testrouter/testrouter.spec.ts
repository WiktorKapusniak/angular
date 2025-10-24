import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testrouter } from './testrouter';

describe('Testrouter', () => {
  let component: Testrouter;
  let fixture: ComponentFixture<Testrouter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testrouter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testrouter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
