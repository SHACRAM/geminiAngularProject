import { Component } from '@angular/core';
import { input } from '@angular/core';
import { Message } from '../../models/message.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-message-item',
  imports: [DatePipe],
  templateUrl: './message-item.component.html',
  styleUrl: './message-item.component.css'
})
export class MessageItemComponent {
  message = input.required<Message>();


}
