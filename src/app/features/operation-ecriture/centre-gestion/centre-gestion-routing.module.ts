import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CentreGestionListComponent } from './pages/centre-gestion-list/centre-gestion-list.component';

const routes: Routes = [
  { path: 'liste', component: CentreGestionListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CentreGestionRoutingModule { }
