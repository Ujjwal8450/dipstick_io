import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DemoService {

  // This is the "Signal" channel
  private openModalSource = new Subject<void>();
  
  // Components listen to this
  openModal$ = this.openModalSource.asObservable();

  // Call this to send the signal
  triggerOpen() {
    this.openModalSource.next();
  }
}