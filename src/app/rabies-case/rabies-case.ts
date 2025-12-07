import { Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
@Component({
  standalone: true,
  selector: 'app-rabies-case',
  imports: [CommonModule, FormsModule],
  templateUrl: './rabies-case.html',
  styleUrl: './rabies-case.css',
})
export class RabiesCase {
date = signal<string>(new Date().toISOString().slice(0, 10));
patientName = signal('');
age = signal<number | null>(null);
rabiesStatus = signal('');
animalType = signal('');
treatmentGiven = signal('');
gender = signal('');
records: any[] = [];

constructor(private firestore: Firestore) {
  const recordsCollection = collection(this.firestore, 'rabiesCases');
  collectionData(recordsCollection, { idField: 'id' })
  .subscribe((data) => {
    this.records = data;
  });
}
async addRecord() {
  const pName = this.patientName();
  const pAgeRaw = this.age() as any;
  const pAge = pAgeRaw === null || pAgeRaw === '' ? null : Number(pAgeRaw);
  const pGender = this.gender();
  const pStatus = this.rabiesStatus();
  const pTreatment = this.treatmentGiven();
  const pType = this.animalType();
  const dateNow = this.date();

  if (!pName) {
    console.warn('addRecord cancelled: patientName is required');
    return;
  }

  console.log('addRecord called (rabies)', { name: pName, age: pAge, gender: pGender, status: pStatus, treatment: pTreatment, type: pType, date: dateNow });

  const recordsCollection = collection(this.firestore, 'rabiesCases');
  try {
    const isoDateOnly = new Date(dateNow).toISOString().slice(0, 10);
    const res = await addDoc(recordsCollection, {
      patientName: pName,
      age: pAge,
      gender: pGender,
      rabiesStatus: pStatus,
      treatmentGiven: pTreatment,
      animalType: pType,
      date: isoDateOnly,
    });
    console.log('Rabies record added', res.id);
    // Optimistically show the new rabies case in the UI
    const newRec = {
      id: (res as any).id,
      patientName: pName,
      age: pAge,
      gender: pGender,
      rabiesStatus: pStatus,
      treatmentGiven: pTreatment,
      animalType: pType,
      date: isoDateOnly,
    };
    this.records = [newRec, ...this.records];
    this.patientName.set('');
    this.age.set(null);
    this.gender.set('');
    this.rabiesStatus.set('');
    this.treatmentGiven.set('');
    this.animalType.set('');
    this.date.set(new Date().toISOString().slice(0, 10));
  } catch (err) {
    console.error('Failed to add rabies record', err);
  }
}

  updateStudent(id: string, newName: string, newAge: number, newGender: string, newrabiesStatus: string, newTreatmentGiven: string, newAnimalType: string, newDate: Date) {
  const studentDoc = doc(this.firestore, `rabiesCases/${id}`);
  updateDoc(studentDoc, { patientName: newName, age: newAge, gender: newGender, rabiesStatus: newrabiesStatus, treatmentGiven: newTreatmentGiven, animalType: newAnimalType, date: newDate});
  }
  
  async deleteRecord(id: string) {
    if (!id) return;
  const studentDoc = doc(this.firestore, `rabiesCases/${id}`);
    await deleteDoc(studentDoc);
  }

  async updateRecord(patient: any) {
    if (!patient?.id) return;
  const studentDoc = doc(this.firestore, `rabiesCases/${patient.id}`);
    const payload: any = {
      patientName: patient.patientName,
      age: patient.age,
      gender: patient.gender,
      rabiesStatus: patient.rabiesStatus,
      treatmentGiven: patient.treatmentGiven,
      animalType: patient.animalType,
      date: patient.date,
    };
    await updateDoc(studentDoc, payload);
  }
}