import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addtimesheet } from './addtimesheet';

describe('Addtimesheet', () => {
  let component: Addtimesheet;
  let fixture: ComponentFixture<Addtimesheet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addtimesheet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addtimesheet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
