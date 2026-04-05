import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addrole } from './addrole';

describe('Addrole', () => {
  let component: Addrole;
  let fixture: ComponentFixture<Addrole>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addrole]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addrole);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
