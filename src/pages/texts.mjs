// Тексты страниц сайта (не игры). {name} и {email} — продавец из owner.json.
// Это черновик для проверки юристом перед запуском оплаты.
export const PAGES = {
  ru: {
    nav: { index: 'К терминалу', authors: 'Авторы', terms: 'Условия', refund: 'Возврат', privacy: 'Конфиденциальность' },
    other: 'English', updated: 'Обновлено', by: 'автор', unknown: 'автор неизвестен', wiki: 'SCP Wiki',
    authors: { title: 'Авторы и лицензии', html: `
<p>«Терминал Фонда» — фанатская игра по вселенной SCP. Она не связана с SCP Wiki и не одобрена ею.</p>
<p>Досье объектов — пересказ статей <a href="https://scp-wiki.wikidot.com">SCP Wiki</a>. Статьи опубликованы по лицензии <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.ru">CC BY-SA 3.0</a>. Тексты игры — досье, сюжет, журналы, письма и загадки — распространяются по той же лицензии: их можно копировать и переделывать, если указать авторов и сохранить лицензию.</p>
<h2>Статьи, по которым написаны досье</h2>
{list}
<h2>Звуки и шрифты</h2>
<ul>
<li>Клавиатура — <a href="https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes">Keyboard Soundpack #1</a>, автор unicaegames, CC0.</li>
<li>Звуки терминала — <a href="https://github.com/tgstation/tgstation">Space Station 13 (tgstation)</a>, CC BY-SA 3.0. Обработаны для игры и распространяются по той же лицензии.</li>
<li>Фоновый звук создан для игры, CC BY-SA 3.0.</li>
<li>Шрифты <a href="https://github.com/IBM/plex">IBM Plex</a> и <a href="https://github.com/googlefonts/caveat">Caveat</a> — SIL Open Font License 1.1.</li>
</ul>` },
    terms: { title: 'Условия использования', html: `
<p>Игру «Терминал Фонда» ведёт {name}, Республика Молдова. Связь: <a href="mailto:{email}">{email}</a>. Играя, вы соглашаетесь с этими условиями.</p>
<h2>Что это</h2>
<p>Текстовая игра в браузере. Главы 1–3 бесплатны. Главы 4–6 и 7–9 открываются разовой покупкой, подписки нет. Цена показана до оплаты.</p>
<p>Все события, документы и организации в игре вымышлены.</p>
<h2>Возраст</h2>
<p>Игра в жанре хоррор, для игроков от 16 лет. Если вам меньше 18 лет, для покупки нужно согласие родителя или опекуна.</p>
<h2>Аккаунт</h2>
<p>Для входа нужен только адрес почты. Покупка привязана к аккаунту, поэтому не теряйте доступ к этой почте. Аккаунт можно удалить в любой момент командой «стереть». Вместе с ним удаляются прогресс и доступ к купленным главам.</p>
<h2>Покупка</h2>
<p>Оплату картой принимает Paddle.com. Paddle выступает продавцом: проводит платёж, начисляет налоги и присылает чек. К платежу применяются также условия Paddle. Возврат описан на странице <a href="refund.ru.html">«Возврат»</a>.</p>
<p>Купленные главы доступны, пока работает игра. Если мы решим её закрыть, предупредим на сайте не менее чем за 30 дней.</p>
<h2>Что можно и чего нельзя</h2>
<p>Тексты игры распространяются по <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.ru">CC BY-SA 3.0</a>, и эти условия не ограничивают права, которые даёт лицензия. Вы платите за доступ к игре, а не за право на тексты.</p>
<p>Нельзя взламывать сервер, подделывать оплату и мешать игре работать. За это аккаунт может быть закрыт.</p>
<h2>Ответственность</h2>
<p>Мы стараемся, чтобы игра работала без сбоев, но не можем обещать, что их не будет никогда. Если купленные главы не открываются, напишите нам: мы исправим это или вернём деньги. Права, которые закон даёт вам как потребителю, остаются в силе.</p>
<h2>Право и изменения</h2>
<p>Действует право Республики Молдова. Если вы живёте в другой стране, обязательная защита потребителей по закону вашей страны сохраняется. Если условия изменятся, новая версия появится на этой странице с новой датой.</p>` },
    refund: { title: 'Возврат', html: `
<p>Деньги за покупку можно вернуть в течение 14 дней. Причину объяснять не нужно, даже если вы уже начали играть.</p>
<h2>Как вернуть</h2>
<ol><li>Напишите на <a href="mailto:{email}">{email}</a> с почты, которую указали при покупке, или воспользуйтесь ссылкой в чеке Paddle.</li>
<li>Укажите номер заказа из чека.</li>
<li>Мы ответим в течение 3 рабочих дней. Деньги вернутся тем же способом, которым вы платили; срок зависит от банка.</li></ol>
<h2>Что будет с игрой</h2>
<p>После возврата купленные главы закроются. Прогресс останется, и если вы купите главы снова, игра продолжится с того же места.</p>
<h2>После 14 дней</h2>
<p>Если главы не открываются или в них ошибка, из-за которой нельзя играть дальше, напишите нам в любое время. Если мы не сможем это исправить, вернём деньги.</p>` },
    privacy: { title: 'Конфиденциальность', html: `
<p>Мы храним только то, без чего игра не сможет сохранить ваш прогресс и покупки. Рекламы и слежки на сайте нет. За данные отвечает {name}, Республика Молдова, <a href="mailto:{email}">{email}</a>.</p>
<h2>Какие данные и зачем</h2>
<div class="scroll"><table><tr><th>Данные</th><th>Зачем</th><th>Основание</th><th>Сколько храним</th></tr>
<tr><td>Имя или позывной в игре и прогресс</td><td>Продолжить игру с того же места</td><td>Договор: работа игры</td><td>Пока вы не сотрёте прогресс или аккаунт</td></tr>
<tr><td>Почта, если вы её указали</td><td>Вход по коду, привязка покупок</td><td>Договор</td><td>Пока вы не удалите аккаунт</td></tr>
<tr><td>Номер заказа и купленные главы</td><td>Открыть главы, оформить возврат</td><td>Договор</td><td>Пока вы не удалите аккаунт</td></tr>
<tr><td>IP-адрес и технические данные браузера</td><td>Работа сайта, защита от ботов</td><td>Законный интерес: безопасность</td><td>Недолго, в журналах сервисов из списка ниже</td></tr></table></div>
<p>Настоящее имя указывать не нужно. Данные карты мы не видим: их получает только Paddle. Анонимные аккаунты без прогресса удаляются через 30 дней.</p>
<h2>Кто обрабатывает данные</h2>
<ul><li>Supabase — аккаунты и прогресс, сервер в Европейском союзе.</li>
<li>Cloudflare — проверка от ботов и работа сайта.</li>
<li>Paddle — оплата, чеки и возвраты. Paddle сам отвечает за данные платежа.</li></ul>
<p>Часть этих компаний работает и за пределами ЕС и Молдовы. Такая передача опирается на стандартные договорные условия. Данные мы не продаём.</p>
<h2>Что хранится в браузере</h2>
<p>Сохранение игры, вход в аккаунт, язык, звук и копия купленных глав. Всё это нужно для самой игры. Рекламных cookies нет.</p>
<h2>Ваши права</h2>
<p>Вы можете получить копию своих данных, исправить их, удалить или возразить против обработки. Удалить всё сразу можно в игре: команда «стереть» после входа. По остальным вопросам пишите на <a href="mailto:{email}">{email}</a>, ответим в течение месяца.</p>
<p>Если вы считаете, что мы нарушаем ваши права, можно пожаловаться в <a href="https://datepersonale.md">Национальный центр по защите персональных данных Молдовы</a> или в орган по защите данных вашей страны.</p>
<h2>Дети</h2>
<p>Игра рассчитана на игроков от 16 лет. Если почту оставил ребёнок младше, напишите нам, и мы удалим аккаунт.</p>` }
  },
  en: {
    nav: { index: 'To the terminal', authors: 'Authors', terms: 'Terms', refund: 'Refunds', privacy: 'Privacy' },
    other: 'Русский', updated: 'Updated', by: 'by', unknown: 'author unknown', wiki: 'SCP Wiki',
    authors: { title: 'Authors and licenses', html: `
<p>Foundation Terminal is a fan game set in the SCP universe. It is not affiliated with or endorsed by the SCP Wiki.</p>
<p>The object files are retellings of articles from the <a href="https://scp-wiki.wikidot.com">SCP Wiki</a>, published under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. The game's texts (files, story, logs, mail and puzzles) are released under the same license: you may copy and adapt them as long as you credit the authors and keep the license.</p>
<h2>Articles behind the object files</h2>
{list}
<h2>Sounds and fonts</h2>
<ul>
<li>Keyboard: <a href="https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes">Keyboard Soundpack #1</a> by unicaegames, CC0.</li>
<li>Terminal sounds: <a href="https://github.com/tgstation/tgstation">Space Station 13 (tgstation)</a>, CC BY-SA 3.0. Processed for the game and shared under the same license.</li>
<li>The background ambience was made for the game, CC BY-SA 3.0.</li>
<li>Fonts: <a href="https://github.com/IBM/plex">IBM Plex</a> and <a href="https://github.com/googlefonts/caveat">Caveat</a>, SIL Open Font License 1.1.</li>
</ul>` },
    terms: { title: 'Terms of use', html: `
<p>Foundation Terminal is run by {name}, Republic of Moldova. Contact: <a href="mailto:{email}">{email}</a>. By playing, you agree to these terms.</p>
<h2>What this is</h2>
<p>A text game played in the browser. Chapters 1–3 are free. Chapters 4–6 and 7–9 open with a one-time purchase; there is no subscription. The price is shown before you pay.</p>
<p>All events, documents and organizations in the game are fictional.</p>
<h2>Age</h2>
<p>This is a horror game for players aged 16 and over. If you are under 18, you need a parent's or guardian's consent to buy.</p>
<h2>Account</h2>
<p>You only need an email address to log in. Purchases are tied to the account, so keep access to that email. You can delete the account at any time with the "erase" command. This also deletes your progress and your access to purchased chapters.</p>
<h2>Purchases</h2>
<p>Card payments are handled by Paddle.com. Paddle is the seller: it processes the payment, charges taxes and sends the receipt. Paddle's own terms also apply to the payment. For refunds, see <a href="refund.html">Refunds</a>.</p>
<p>Purchased chapters stay available for as long as the game is running. If we decide to close it, we will announce it on the site at least 30 days ahead.</p>
<h2>What you may and may not do</h2>
<p>The game's texts are released under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, and these terms do not limit the rights that license gives you. You pay for access to the game, not for rights to the texts.</p>
<p>You may not attack the server, fake payments or disrupt the game. Accounts used for this may be closed.</p>
<h2>Liability</h2>
<p>We do our best to keep the game running, but we cannot promise it will never fail. If chapters you bought do not open, write to us and we will fix it or refund you. Your legal rights as a consumer are not affected.</p>
<h2>Law and changes</h2>
<p>These terms are governed by the law of the Republic of Moldova. If you live elsewhere, you keep the mandatory consumer protection of your country. If the terms change, the new version will appear on this page with a new date.</p>` },
    refund: { title: 'Refunds', html: `
<p>You can get your money back within 14 days of purchase. You do not need to give a reason, even if you have already started playing.</p>
<h2>How to get a refund</h2>
<ol><li>Write to <a href="mailto:{email}">{email}</a> from the email you used for the purchase, or use the link in your Paddle receipt.</li>
<li>Include the order number from the receipt.</li>
<li>We will reply within 3 business days. The money goes back the way you paid; how long it takes depends on your bank.</li></ol>
<h2>What happens to the game</h2>
<p>After a refund, the purchased chapters close. Your progress is kept, and if you buy the chapters again you will continue from the same place.</p>
<h2>After 14 days</h2>
<p>If the chapters do not open, or a bug stops you from continuing, write to us at any time. If we cannot fix it, we will refund you.</p>` },
    privacy: { title: 'Privacy policy', html: `
<p>We store only what the game needs to keep your progress and purchases. There are no ads and no tracking. The person responsible for the data is {name}, Republic of Moldova, <a href="mailto:{email}">{email}</a>.</p>
<h2>What we store and why</h2>
<div class="scroll"><table><tr><th>Data</th><th>Purpose</th><th>Legal basis</th><th>How long</th></tr>
<tr><td>In-game name or callsign, and progress</td><td>Continue where you left off</td><td>Contract: running the game</td><td>Until you erase your progress or account</td></tr>
<tr><td>Email, if you give it</td><td>Login by code, linking purchases</td><td>Contract</td><td>Until you delete the account</td></tr>
<tr><td>Order number and purchased chapters</td><td>Opening chapters, handling refunds</td><td>Contract</td><td>Until you delete the account</td></tr>
<tr><td>IP address and technical browser data</td><td>Running the site, blocking bots</td><td>Legitimate interest: security</td><td>Briefly, in the logs of the services listed below</td></tr></table></div>
<p>You do not need to use your real name. We never see your card details; only Paddle receives them. Anonymous accounts without progress are deleted after 30 days.</p>
<h2>Who processes the data</h2>
<ul><li>Supabase: accounts and progress, on a server in the European Union.</li>
<li>Cloudflare: bot check and site delivery.</li>
<li>Paddle: payments, receipts and refunds. Paddle is itself responsible for the payment data.</li></ul>
<p>Some of these companies also operate outside the EU and Moldova. Such transfers rely on standard contractual clauses. We do not sell data.</p>
<h2>What is stored in your browser</h2>
<p>Your saved game, login, language, sound setting and a copy of purchased chapters. All of it is needed for the game itself. There are no advertising cookies.</p>
<h2>Your rights</h2>
<p>You can get a copy of your data, correct it, delete it or object to its use. To delete everything at once, use the "erase" command in the game after logging in. For anything else, write to <a href="mailto:{email}">{email}</a> and we will reply within a month.</p>
<p>If you believe we are violating your rights, you can complain to the <a href="https://datepersonale.md">National Center for Personal Data Protection of Moldova</a> or to the data protection authority of your country.</p>
<h2>Children</h2>
<p>The game is meant for players aged 16 and over. If a younger child has given us an email, write to us and we will delete the account.</p>` }
  }
};
