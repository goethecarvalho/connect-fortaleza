import { Component, OnInit } from '@angular/core';
import * as AOS from 'aos';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  nome: string = '';
  email: string = '';
  mensagem: string = '';

  ngOnInit() {
    AOS.init({ duration: 1000, once: true });
  }

  get whatsappUrl(): string {
    const numero = '558999999999'; // Troque pelo seu número
    const texto = `Olá! Meu nome é ${this.nome || '(não informado)'}.\n` +
                  `E-mail: ${this.email || '(não informado)'}\n` +
                  `Mensagem: ${this.mensagem || '(nenhuma mensagem)'}`;
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  }

  enviarWhatsApp() {
    window.open(this.whatsappUrl, '_blank');
  }
}
