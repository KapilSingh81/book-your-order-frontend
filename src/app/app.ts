import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PwaBanner } from './features/shared/components/pwa-banner/pwa-banner';
import { PwaService } from './features/shared/services/pwa.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PwaBanner],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // Install / update events app khulte hi pakadne ke liye service yahin bana do
  private readonly pwa = inject(PwaService);
}
