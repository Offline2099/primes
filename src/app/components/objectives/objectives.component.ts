import { Component, inject, input, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { Mode } from '../../constants/mode.enum';
import { LevelState } from '../../constants/level-state.enum';
import { LevelObjective } from '../../types/level-objective.interface';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-objectives',
  host: {
    '[class.game-easy]': 'mode() === Mode.easy',
    '[class.game-normal]': 'mode() === Mode.normal',
    '[class.game-hard]': 'mode() === Mode.hard',
    '[class.game-failed]': 'levelState() === LevelState.failed'
  },
  imports: [NgClass],
  templateUrl: './objectives.component.html',
  styleUrl: './objectives.component.scss'
})
export class ObjectivesComponent {

  readonly Mode = Mode;
  readonly LevelState = LevelState;

  private layout = inject(LayoutService);

  mode = input.required<Mode>();
  levelState = input.required<LevelState>();
  objectives = input.required<LevelObjective[]>();
  currentObjectiveIndex = input.required<number>();

  currentNumber = computed(() => this.objectives()[this.currentObjectiveIndex()]?.n || 0);

  isDesktop = this.layout.isDesktop;

}
