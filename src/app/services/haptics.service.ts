import { Injectable } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Injectable({ providedIn: 'root' })
export class HapticsService {

  async impact() {
    await Haptics.impact({ style: ImpactStyle.Medium });
  }

  async light() {
    await Haptics.impact({ style: ImpactStyle.Light });
  }

  async heavy() {
    await Haptics.impact({ style: ImpactStyle.Heavy });
  }

  async selection() {
    await Haptics.selectionStart();
    await Haptics.selectionChanged();
    await Haptics.selectionEnd();
  }
}
