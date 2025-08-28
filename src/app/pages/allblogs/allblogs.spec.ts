import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Allblogs } from './allblogs';

describe('Allblogs', () => {
  let component: Allblogs;
  let fixture: ComponentFixture<Allblogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Allblogs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Allblogs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
