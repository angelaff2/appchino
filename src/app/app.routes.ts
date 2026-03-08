import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CategoryComponent } from './pages/category/category.component';  // ← coincide con export
import { StudyComponent } from './pages/study/study.component';
import { ExamComponent } from './pages/exam/exam.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'category/:name', component: CategoryComponent },
  { path: 'study/:name', component: StudyComponent },
  { path: 'exam/:name', component: ExamComponent },
  { path: '**', redirectTo: '' }
];