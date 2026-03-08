import { Component, OnInit } from '@angular/core';
import { NgFor, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WordsService } from '../../services/words.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, RouterLink, TitleCasePipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  categories: string[] = [];

  constructor(private wordsService: WordsService) {}

  ngOnInit(): void {

    // 🔥 EXACTAMENTE IGUAL QUE EN STUDY:
    // Step 1: el servicio ya cargó JSON (porque Study también usa esto).
    // Step 2: simplemente leemos las categorías.
    console.log("🔥 getCategories():", this.wordsService.getCategories());

    this.categories = this.wordsService.getCategories();

    console.log("🔥 Categorías recibidas en Home:", this.categories);
  }

  getIcon(cat: string): string {
    const key = (cat || '').toLowerCase();
    const map: Record<string,string> = {
      'familia': '👨‍👩‍👧‍👦',
      'numeros': '🔢',
      'tamaños': '📏',
      'animales': '🐼',
      
'elementos': '☀️',


'comidas y bebidas': '🍽️',

      'verbos': '🈶',
      'comida': '🥟',
      'colores': '🎨',
      'lugares': '⛩️',
      'clase': '📜',
      'Relaciones': '🧑‍🤝‍🧑',
      'disculpas y respuestas': '🙏',
      'demostrativos': '👈👉',
      'preguntas': '❓',
      'pronombres personales': '🧑',
      'países y nacionalidades': '🌏',
    };
    return map[key] ?? '🧧';
  }
}