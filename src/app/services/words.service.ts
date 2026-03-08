import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Word } from '../models/word.model';

@Injectable({ providedIn: 'root' })
export class WordsService {

  private http = inject(HttpClient);

  private storageKey = 'cn_words_v1';
  private base: Word[] = [];
  private added: Word[] = [];

  constructor() {

    const saved = localStorage.getItem(this.storageKey);
    this.added = saved ? JSON.parse(saved) : [];

    // cargar JSON desde /assets/data
    this.http.get<Word[]>('/assets/words.json').subscribe({
      next: data => {
        this.base = Array.isArray(data) ? data : [];
        console.log("🔥 JSON CARGADO:", this.base);
        console.log("🔥 JSON CARGADO:", data);
console.log("🔥 BASE:", this.base);
console.log("🔥 ADDED:", this.added);
console.log("🔥 ALL():", this.all());
console.log("🔥 CATEGORÍAS:", [...new Set(this.all().map(w => w.category))]);

      },
      error: e => console.error("❌ ERROR JSON", e)
    });
  }

  private all(): Word[] {
    return [...this.base, ...this.added];
  }

  getCategories(): string[] {
    return [...new Set(this.all().map(w => w.category))].sort();
  }

  getWordsByCategory(category: string): Word[] {
    return this.all().filter(w => w.category === category);
  }

  addWord(word: Word) {
    this.added.push(word);
    localStorage.setItem(this.storageKey, JSON.stringify(this.added));
  }

  deleteWord(word: Word) {
    this.added = this.added.filter(w =>
      !(
        w.spanish === word.spanish &&
        w.pinyin  === word.pinyin &&
        w.hanzi   === word.hanzi &&
        w.category=== word.category
      )
    );
    localStorage.setItem(this.storageKey, JSON.stringify(this.added));
  }
}