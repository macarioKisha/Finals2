import { Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
@Component({
  standalone: true,
  selector: 'app-daily-service-record',
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-service-record.html',
  styleUrl: './daily-service-record.css',
})
export class DailyServiceRecord {
date = signal<string>(new Date().toISOString().slice(0, 10));
patientName = signal('');
age = signal<number | null>(null);
gender = signal('');
sicknessDiagnosed = signal('');
treatmentPeriod = signal('');
attendingPhysician = signal('');
records: any[] = [];

constructor(private firestore: Firestore) {
  const recordsCollection = collection(this.firestore, 'dailyServiceRecords');
  collectionData(recordsCollection, { idField: 'id' })
  .subscribe((data) => {
    this.records = data;
  });
}
async addRecord() {
  const pName = this.patientName();
  const rawAge = this.age() as any;
  const pAge = rawAge === null || rawAge === '' ? null : Number(rawAge);
  const pGender = this.gender();
  const pSickness = this.sicknessDiagnosed();
  const pTreatment = this.treatmentPeriod();
  const pPhysician = this.attendingPhysician();
  const dateNow = this.date(); // already YYYY-MM-DD string

  if (!pName) {
    console.warn('addRecord cancelled: patientName is required');
    return;
  }

    const recordsCollection = collection(this.firestore, 'dailyServiceRecords');
  try {
    const res = await addDoc(recordsCollection, {
      patientName: pName,
      age: pAge,
      gender: pGender,
      sicknessDiagnosed: pSickness,
      treatmentPeriod: pTreatment,
      attendingPhysician: pPhysician,
      date: dateNow,
    });
    console.log('Record added', res.id);
    // Optimistically show the new record in the UI immediately
    const newRec = {
      id: (res as any).id,
      patientName: pName,
      age: pAge,
      gender: pGender,
      sicknessDiagnosed: pSickness,
      treatmentPeriod: pTreatment,
      attendingPhysician: pPhysician,
      date: dateNow,
    };
    this.records = [newRec, ...this.records];
    // reset form
    this.patientName.set('');
    this.age.set(null);
    this.gender.set('');
    this.sicknessDiagnosed.set('');
    this.treatmentPeriod.set('');
    this.attendingPhysician.set('');
    this.date.set(new Date().toISOString().slice(0, 10));
  } catch (err) {
    console.error('Failed to add record', err);
  }
}

  updateStudent(id: string, newName: string, newAge: number, newGender: string, newSicknessDiagnoss: string, newTreatmentProvided: string, newAttendingPhysician: string, newDate: Date) {
  const studentDoc = doc(this.firestore, `dailyServiceRecords/${id}`);
  updateDoc(studentDoc, { patientName: newName, age: newAge, gender: newGender, sicknessDiagnosed: newSicknessDiagnoss, treatmentPeriod: newTreatmentProvided, attendingPhysician: newAttendingPhysician, date: newDate});
}

  async deleteRecord(id: string) {
    if (!id) return;
  const studentDoc = doc(this.firestore, `dailyServiceRecords/${id}`);
    await deleteDoc(studentDoc);
  }

  async updateRecord(patient: any) {
    if (!patient?.id) return;
  const studentDoc = doc(this.firestore, `dailyServiceRecords/${patient.id}`);
    const payload: any = {
      patientName: patient.patientName,
      age: patient.age,
      gender: patient.gender,
      sicknessDiagnosed: patient.sicknessDiagnosed,
      treatmentPeriod: patient.treatmentPeriod,
      attendingPhysician: patient.attendingPhysician,
      date: patient.date,
    };
    await updateDoc(studentDoc, payload);
  }
}