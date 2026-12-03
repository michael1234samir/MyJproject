import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Managecomps } from './managecomps';

describe('Managecomps', () => {
  let component: Managecomps;
  let fixture: ComponentFixture<Managecomps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Managecomps],
    }).compileComponents();

    fixture = TestBed.createComponent(Managecomps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
