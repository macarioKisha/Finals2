import { Injectable } from '@angular/core';
import { Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
@Injectable({
  providedIn: 'root',
})
export class Service {
  title = signal('Clinic Management System');

  
}
