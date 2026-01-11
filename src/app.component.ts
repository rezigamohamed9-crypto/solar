
import { Component, signal, computed, inject, ElementRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PLANETS } from './data/planets';
import { Planet } from './models/planet.model';
import { GeminiService } from './services/gemini.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private geminiService = inject(GeminiService);

  planets = signal<Planet[]>(PLANETS);
  selectedIndex = signal<number>(2); // Start at Earth (index 2)
  isDetailOpen = signal<boolean>(false);
  
  // Chat state
  chatQuestion = signal<string>('');
  chatResponse = signal<string | null>(null);
  isChatLoading = signal<boolean>(false);
  isChatOpen = signal<boolean>(false);

  selectedPlanet = computed(() => this.planets()[this.selectedIndex()]);

  selectPlanet(index: number) {
    this.selectedIndex.set(index);
    this.isDetailOpen.set(false); // Close detail when switching
    this.closeChat();
  }

  toggleDetail() {
    this.isDetailOpen.update(v => !v);
  }

  closeDetail() {
    this.isDetailOpen.set(false);
  }

  // Visual helper for 3D transforms
  getPlanetStyle(index: number) {
    const diff = index - this.selectedIndex();
    const z = diff * -2300;
    const opacity = 1 - (Math.abs(diff) * 0.4); // Fade out distant planets
    
    // The exact transform logic from original CSS:
    // When active: translateZ(0)
    // Next: translateZ(-2300px)
    // Prev: translateZ(2300px)
    return {
      'transform': `translateZ(${z}px) translateY(0) rotateX(4deg) scaleX(0.89)`,
      'opacity': opacity < 0 ? 0 : opacity,
      'pointer-events': diff === 0 ? 'all' : 'none'
    };
  }

  // Visual helper for navigation dots positioning
  getNavStyle(index: number) {
    // Original CSS calculated top based on index.
    // We can simulate this relative vertical list with flex/grid in template, 
    // but preserving the original exact absolute positioning look might be cleaner with style binding if we want exact replica.
    // However, flexbox is easier. Let's stick to flexbox in the template.
    return {}; 
  }

  getBoxShadow(planet: Planet) {
    // Specific atmospheric effects from original CSS
    if (planet.name === 'Saturn') {
      return `0 -590px 150px black inset, 0 0px 130px 40px ${planet.shadowColor} inset, 0 0px 23px 4px ${planet.shadowColor} inset, 0 -10px 130px rgba(188, 143, 127, 0.6)`;
    }
    return `0 -590px 150px black inset, 0 0px 130px 40px ${planet.shadowColor} inset, 0 0px 23px 4px ${planet.shadowColor} inset, 0 -10px 130px ${planet.shadowColor}`;
  }

  // Gemini Chat
  openChat() {
    this.isChatOpen.set(true);
    this.chatQuestion.set('');
    this.chatResponse.set(null);
  }

  closeChat() {
    this.isChatOpen.set(false);
  }

  async askGemini() {
    if (!this.chatQuestion().trim()) return;

    this.isChatLoading.set(true);
    this.chatResponse.set(null);
    
    const planetName = this.selectedPlanet().name;
    const response = await this.geminiService.askPlanetQuestion(planetName, this.chatQuestion());
    
    this.chatResponse.set(response);
    this.isChatLoading.set(false);
  }
}
