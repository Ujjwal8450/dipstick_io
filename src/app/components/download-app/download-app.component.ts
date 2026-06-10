import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-download-app',
  templateUrl: './download-app.component.html',
  styleUrls: ['./download-app.component.css']
})
export class DownloadAppComponent implements OnInit {

  features = [
    { icon: 'smartphone', text: 'Mobile Optimized Reports' },
    { icon: 'bell', text: 'Real-time Notifications' },
    { icon: 'zap', text: 'Instant Access' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}