(() => {
  const form = document.getElementById('interest-form');
  if (!form) return;
  const output = document.getElementById('interest-output');
  const heading = document.getElementById('interest-heading');
  const list = document.getElementById('interest-results');
  const paths = new Map([
    ['language', ['通訳・観光案内など、ことばで人をつなぐ仕事。', '#local-language', '英語を学べる学校の例']],
    ['technology', ['プログラマー・機械の整備など。仕事で何を作り、何を直すのかを調べましょう。', '#local-tech', '情報を学べる学校の例']],
    ['food', ['農業・食品製造・調理など。育てる仕事と加工する仕事を比べてみましょう。', '#local-tech', '農業・食品を学べる学校の例']],
    ['care', ['看護・介護・保育など。誰をどんな場面で支えるか、違いを見てみましょう。', '#local-care', '看護を学べる学校の例']],
    ['general', ['普通科と総合学科の授業や、入学後に選べる科目を比べてみましょう。', '#local-general', '普通科・総合学科の例']],
    ['flex', ['課題の提出方法、登校の日数や場所、質問できる時間を比べてみましょう。', '#local-study', '通い方が異なる学校の例']]
  ]);
  form.addEventListener('submit', event => {
    event.preventDefault();
    list.replaceChildren();
    for (const key of new FormData(form).getAll('interest')) {
      const option = paths.get(key);
      if (!option) continue;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = option[1];
      a.textContent = option[2];
      li.append(option[0] + ' ', a);
      list.append(li);
    }
    if (!list.childElementCount) {
      const li = document.createElement('li');
      li.textContent = 'まだ決まっていなくても大丈夫です。学校の例を見て、気になる授業を一つ探してみましょう。';
      list.append(li);
    }
    output.hidden = false;
    heading.focus();
  });
  const clear = () => { list.replaceChildren(); output.hidden = true; };
  form.addEventListener('reset', clear);
  form.addEventListener('change', clear);
})();
