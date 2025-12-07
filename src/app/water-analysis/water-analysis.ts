import { Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
@Component({
  selector: 'app-water-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './water-analysis.html',
  styleUrls: ['./water-analysis.css'],
})
export class WaterAnalysis {
date = signal<string>(new Date().toISOString().slice(0, 10));
sourceAddress = signal('');
waterStatus = signal('');
remarks = signal('');
records: any[] = [];

constructor(private firestore: Firestore) {
  const recordsCollection = collection(this.firestore, 'waterAnalyses');
  collectionData(recordsCollection, { idField: 'id' })
  .subscribe((data) => {
    this.records = data;
  });
}
async addRecord() {
  const address = this.sourceAddress();
  const status = this.waterStatus();
  const remark = this.remarks();
  const dateNow = this.date();

  if (!address) {
    console.warn('addRecord cancelled: address is required');
    return;
  }

  const recordsCollection = collection(this.firestore, 'waterAnalyses');
  try {
    const isoDateOnly = new Date(dateNow).toISOString().slice(0, 10);
  const res = await addDoc(recordsCollection, {
      sourceAddress: address,
      waterStatus: status,
      remarks: remark,
      date: isoDateOnly,
    });
    console.log('Water record added', res.id);
    this.sourceAddress.set('');
    this.waterStatus.set('');
    this.remarks.set('');
    this.date.set(new Date().toISOString().slice(0, 10));
  } catch (err) {
    console.error('Failed to add water record', err);
  }
}
  
  updateStudent(id: string, newAddress: string, newWaterStatus: string, newremarks: string, newDate: Date) {
  const studentDoc = doc(this.firestore, `waterAnalyses/${id}`);
  updateDoc(studentDoc, { sourceAddress: newAddress, waterStatus: newWaterStatus, remarks: newremarks, date: newDate});
  }
  
  async deleteRecord(id: string) {
    if (!id) return;
  const studentDoc = doc(this.firestore, `waterAnalyses/${id}`);
    await deleteDoc(studentDoc);
  }

  async updateRecord(patient: any) {
    if (!patient?.id) return;
  const studentDoc = doc(this.firestore, `waterAnalyses/${patient.id}`);
    const payload: any = {
      sourceAddress: patient.sourceAddress,
      waterStatus: patient.waterStatus,
      remarks: patient.remarks,
      date: patient.date,
    };
    await updateDoc(studentDoc, payload);
  }

}