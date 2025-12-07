import { Component, signal } from '@angular/core';
import { DailyServiceRecord } from "./daily-service-record/daily-service-record";
import { RabiesCase } from './rabies-case/rabies-case';
import { WaterAnalysis } from './water-analysis/water-analysis';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('labAct2');
}
