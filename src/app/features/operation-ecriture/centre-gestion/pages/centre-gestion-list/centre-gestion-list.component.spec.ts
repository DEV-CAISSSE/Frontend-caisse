import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentreGestionListComponent } from './centre-gestion-list.component';

describe('CentreGestionListComponent', () => {
  let component: CentreGestionListComponent;
  let fixture: ComponentFixture<CentreGestionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CentreGestionListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentreGestionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
