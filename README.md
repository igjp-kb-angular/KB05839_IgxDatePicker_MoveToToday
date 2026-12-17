# igxDatePicker カレンダーを本日(または指定日付)に移動するボタンを追加する

IgxDatePicker のカレンダーを、本日の日付に移動するボタンを追加するサンプルです。
IgxDatePicker のカレンダーに表示する月は、IgxCalendar の `viewDate` プロパティで変更できます。
このサンプルでは、`igxPickerActions` のテンプレートにボタンを配置し、押されたときに `viewDate` に本日の日付を設定して、カレンダーを本日の月に戻しています。

詳しい解説は、KB 記事「[igxDatePicker カレンダーを本日(または指定日付)に移動するボタンを追加する](https://kb.jp.infragistics.com/?p=5839)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-date-picker` の `igxPickerActions` テンプレートに、「本日へ移動」ボタンを配置しています。テンプレートの変数 `calendar` が、ポップアップ内の IgxCalendar です。
- [src/app/home/home.ts](src/app/home/home.ts): `moveToday` で、IgxCalendar の `viewDate` に `new Date()` を設定しています。日本語のロケールも登録しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
