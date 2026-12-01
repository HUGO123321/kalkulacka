import { bootstrapApplication } from '@angular/platform-browser';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { provideRouter } from '@angular/router';
import { addIcons } from 'ionicons';
import { calculatorOutline, timeOutline, settingsOutline, trashOutline, copyOutline, backspaceOutline, moonOutline, sunnyOutline } from 'ionicons/icons';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

addIcons({ calculatorOutline, timeOutline, settingsOutline, trashOutline, copyOutline, backspaceOutline, moonOutline, sunnyOutline });

bootstrapApplication(AppComponent, {
  providers: [provideIonicAngular(), provideRouter(routes)],
}).catch((error) => console.error(error));
