import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentreGestionEditComponent } from './centre-gestion-edit.component';

describe('CentreGestionEditComponent', () => {
  let component: CentreGestionEditComponent;
  let fixture: ComponentFixture<CentreGestionEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CentreGestionEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentreGestionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
