import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Viewuserblogs } from './viewuserblogs';

describe('Viewuserblogs', () => {
  let component: Viewuserblogs;
  let fixture: ComponentFixture<Viewuserblogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Viewuserblogs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Viewuserblogs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
