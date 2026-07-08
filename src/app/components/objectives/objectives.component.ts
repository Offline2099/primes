import { Component, computed, input, output } from '@angular/core';
import { LevelObjective } from '../../types/level-objective.interface';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-objectives',
  imports: [NgClass],
  templateUrl: './objectives.component.html',
  styleUrl: './objectives.component.scss',
})
export class ObjectivesComponent {

  objectives = input.required<LevelObjective[]>();
  allObjectivesReached = computed<boolean>(() => 
    this.objectives().every(objective =>  objective.isReached)
  );
  
  next = output<void>();

  onNext(): void {
    this.next.emit();
  }

}
