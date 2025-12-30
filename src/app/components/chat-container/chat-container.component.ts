import { Component, inject, WritableSignal } from '@angular/core';
import { Message } from '../../models/message.model';
import { MessageListComponent } from '../message-list/message-list.component';
import { signal } from '@angular/core';
import { computed, Signal } from '@angular/core';
import { MessageInputComponent } from '../message-input/message-input.component';
import {GeminiService} from "../../services/gemini.service";



@Component({
  selector: 'app-chat-container',
  imports: [MessageListComponent, MessageInputComponent],
  templateUrl: './chat-container.component.html',
  styleUrl: './chat-container.component.css'
})
export class ChatContainerComponent {
  messages =  signal(<Message[]>([
    {
  id: "1",
  text: "Hello! How can I assist you today?",
  role: 'assistant',
  timestamp : new Date()
  }
  ]));
  isLoading  = signal(false);
  messageCount : Signal<number> = computed(() => this.messages().length);
  private geminiService = inject(GeminiService);

  //Reception du message de l'utilisateur
  handleSendMessage(newMessageText : string){
    const newMessage: Message = {
      id: (this.messageCount() + 1).toString(),
      text: newMessageText,
      role: 'user',
      timestamp: new Date()
    }
    this.messages.update(prev => [...prev, newMessage]);


// Appel à l'API Gemini via le service
    this.geminiService.sendMessage(newMessageText).subscribe({
      next: responseText => {
      const assistantMessage: Message = {
        id: (this.messageCount() + 1).toString(),
        text: responseText,
        role: 'assistant',
        timestamp: new Date()
      };
      this.messages.update(prev => [...prev, assistantMessage]);
      this.isLoading.set(false);
      },


      //Gestion de l'affichage en cas d'erreur
      error: (err)=>{
        this.isLoading.set(false);
        console.log(err.message)
        const errorMessage: Message ={
          id: (this.messageCount() + 1).toString(),
          text: err,
          role: 'assistant',
          timestamp: new Date()
        }
        this.messages.update(prev => [...prev, errorMessage]);
      }
    })
    this.isLoading.set(true);}
}

