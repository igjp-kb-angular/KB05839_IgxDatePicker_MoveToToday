import { registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgxCalendarComponent } from '@infragistics/igniteui-angular/calendar';
import { IgxDatePickerComponent } from '@infragistics/igniteui-angular/date-picker';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxPickerActionsDirective } from '@infragistics/igniteui-angular/core';

registerLocaleData(localeJa);

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IgxButtonDirective, IgxDatePickerComponent, IgxPickerActionsDirective],
})
export class Home {
  protected date = new Date();

  protected moveToday(calendar: IgxCalendarComponent) {
    // 本日を表示する
    calendar.viewDate = new Date();
  }
}
