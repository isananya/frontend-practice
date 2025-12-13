import { Component } from '@angular/core';
import { UserService } from '../../services/user';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-user-add',
  imports: [FormsModule],
  templateUrl: './user-add.html',
  styleUrl: './user-add.css',
})
export class UserAdd {
  user : any= [];

  constructor(private userService: UserService) {}
  addUser() {
  this.userService.addUser(this.user).subscribe(() => {
    alert('User added');
  });
}

}
