import { Routes } from '@angular/router';
import { Answer1 } from './answer1/answer1';
import { Answer2 } from './answer2/answer2';
import { Answer3 } from './answer3/answer3';
import { Answer4 } from './answer4/answer4';
import { Emplistcomp } from './emplistcomp';
import { EmpAddComponent } from './empaddcomp';
import { ParentComponent } from './answer8/parent.component';
import { Answer7 } from './answer7/answer7';
export const routes: Routes = [  
    { path: '', redirectTo: 'answer1', pathMatch: 'full' },
    { path: 'answer1', component: Answer1 },
     { path: 'answer2', component: Answer2 },
      { path: 'answer3', component: Answer3 },
       { path: 'answer4', component: Answer4 },
       { path: 'answer5', component: Emplistcomp  },
       { path: 'answer6', component: EmpAddComponent },

        { path: 'answer7', component: Answer7 },
        { path: 'answer8', component:  ParentComponent },
        

];
