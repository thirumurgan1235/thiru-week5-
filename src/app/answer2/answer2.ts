import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-answer2',
    imports: [FormsModule],
  templateUrl: './answer2.html',
  styleUrl: './answer2.css'
})
export class Answer2 {
   name: string = 'Alice';
  age: number = 22;

}
