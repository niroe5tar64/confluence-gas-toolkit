// テスト中のログ出力を抑制する（エラー系テストの意図的なログが紛らわしいため）
// ログを確認したい場合は TEST_LOG=1 bun test で実行する
if (process.env.TEST_LOG !== "1") {
  const noop = () => {};
  console.log = noop;
  console.warn = noop;
  console.error = noop;
}
