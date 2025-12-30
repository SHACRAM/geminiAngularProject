import { Component } from '@angular/core';
import { Message } from '../../models/message.model';
import { input } from '@angular/core';
import { MessageItemComponent } from '../message-item/message-item.component';

@Component({
  selector: 'app-message-list',
  imports: [MessageItemComponent],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.css'
})
export class MessageListComponent {
  messages = input<Message[]>([]);
  isLoading = input<boolean>(false);

}
