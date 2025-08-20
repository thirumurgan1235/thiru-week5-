import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-answer1',
  imports: [FormsModule],
  templateUrl: './answer1.html',
  styleUrl: './answer1.css'
})
export class Answer1 {
    name: string = 'John';
  age: number = 20;

}
