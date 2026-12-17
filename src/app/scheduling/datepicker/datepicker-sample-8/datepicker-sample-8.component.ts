import { Component } from "@angular/core";
import { CalendarView, IgxDatePickerComponent } from "igniteui-angular";

@Component({
  selector: "app-datepicker-sample-8",
  styleUrls: ["./datepicker-sample-8.component.scss"],
  templateUrl: "./datepicker-sample-8.component.html"
})
export class DatepickerSample8Component {
  public date = new Date();
  public moveToday(datePicker: IgxDatePickerComponent) {
    // 本日を表示する
    datePicker.calendar.viewDate = new Date();
  }
}
