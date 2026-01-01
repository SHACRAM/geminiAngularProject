import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { NgModel } from '@angular/forms';
import { output } from '@angular/core';
import { input } from '@angular/core';

@Component({
  selector: 'app-message-input',
  imports: [FormsModule],
  templateUrl: './message-input.component.html',
  styleUrl: './message-input.component.css'
})
export class MessageInputComponent {
  newMessageText: string = '';
  isLoading = input<boolean>(false);


  sendMessageEvent = output<string>();

  sendMessage(){
    const text = this.newMessageText.trim();
    if(text.length > 0){
      this.sendMessageEvent.emit(text);
    }
    this.newMessageText = '';
  }

  handleKeyDown(event : Event){
    const keyboardEvent = event as KeyboardEvent;
    if(keyboardEvent.key === 'Enter'){
      if(keyboardEvent.shiftKey){
      return;
      } else {
      keyboardEvent.preventDefault();
      this.sendMessage();
      }
    }
  }

}
