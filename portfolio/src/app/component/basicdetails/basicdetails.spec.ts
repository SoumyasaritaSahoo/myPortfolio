import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Basicdetails } from './basicdetails';

describe('Basicdetails', () => {
  let component: Basicdetails;
  let fixture: ComponentFixture<Basicdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Basicdetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Basicdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
