import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-answer3',
  imports: [FormsModule],
  templateUrl: './answer3.html',
  styleUrl: './answer3.css'
})
export class Answer3 {
    name: string = 'Rahul';
  age: number = 30;

  getMessage() {
    if (this.age < 13) return `Hello ${this.name}, you are child`;
    else if (this.age >= 13 && this.age <= 19) return `Hello ${this.name}, you are teenager`;
    else return `Hello ${this.name}, you are an adult`;

}
}
