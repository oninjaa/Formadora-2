import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonBadge, IonTabBar, IonTabButton, IonIcon, IonLabel, IonInput, IonFooter, IonButton, IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeSharp, personSharp, extensionPuzzleSharp } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-api',
  templateUrl: './api.page.html',
  styleUrls: ['./api.page.scss'],
  standalone: true,
  imports: [ IonContent, IonBadge, IonTabBar, IonTabButton, IonIcon, IonLabel, IonInput, IonFooter, IonButton, IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonText, RouterLink, CommonModule, FormsModule]
})
export class ApiPage {



  constructor() {
    addIcons({
      homeSharp ,
      personSharp,
      extensionPuzzleSharp
    });
   }
  cep: string = '';
  loading = false;
  error: string | null = null;
  address: any = null;

  private limpaCep(raw: string) {
    return (raw || '').replace(/\D/g, '');
  }

  get cepDigits(): string {
    return this.limpaCep(this.cep || '');
  }

  onCepChange(event: any) {
    const raw = typeof event === 'string' ? event : (event?.detail?.value ?? this.cep ?? '');
    const digits = this.limpaCep(raw).slice(0, 8);
    if (digits.length > 5) {
      this.cep = digits.slice(0, 5) + '-' + digits.slice(5);
    } else {
      this.cep = digits;
    }
  }

  async buscarCep() {
    this.error = null;
    this.address = null;
    const onlyDigits = this.limpaCep(this.cep);
    if (!/^[0-9]{8}$/.test(onlyDigits)) {
      this.error = 'Digite um CEP válido (apenas 8 números).';
      return;
    }

    this.loading = true;
    try {
      const apiDaFormadora = await fetch(`https://viacep.com.br/ws/${onlyDigits}/json/`);
      if (!apiDaFormadora.ok) throw new Error('Erro na requisição');
      const data = await apiDaFormadora.json();
      if (data.erro) {
        this.error = 'CEP não encontrado. Digite um CEP válido.';
      } else {
        this.address = data;
      }
    } catch (e) {
      this.error = 'Erro ao consultar o CEP. Tente novamente.';
    } finally {
      this.loading = false;
    }
  }

  resetSearch() {
    this.cep = '';
    this.address = null;
    this.error = null;
    this.loading = false;
  }

  ionViewWillEnter() {
    this.resetSearch();
  }



}
