// HTML要素の取得
const japaneseDisplay = document.getElementById('japanese-display');
const kanaDisplay      = document.getElementById('kana-display');
const scoreDisplay     = document.getElementById('scoreDisplay');
const gaugeDisplay     = document.getElementById('gaugeDisplay');
const startMessage     = document.getElementById('start-message');
const container        = document.querySelector('.container');


// かなとローマ字の対応表
const romaMap = {
	// ひらがな基本
	'あ':['a'], 'い':['i'], 'う':['u','wu'], 'え':['e'], 'お':['o'],
	'か':['ka','ca'], 'き':['ki'], 'く':['ku','cu'], 'け':['ke'], 'こ':['ko','co'],
	'さ':['sa'], 'し':['si','shi','ci'], 'す':['su'], 'せ':['se','ce'], 'そ':['so'],
	'た':['ta'], 'ち':['ti','chi','cy'], 'つ':['tu','tsu'], 'て':['te'], 'と':['to'],
	'な':['na'], 'に':['ni'], 'ぬ':['nu'], 'ね':['ne'], 'の':['no'],
	'は':['ha'], 'ひ':['hi'], 'ふ':['hu','fu'], 'へ':['he'], 'ほ':['ho'],
	'ま':['ma'], 'み':['mi'], 'む':['mu'], 'め':['me'], 'も':['mo'],
	'や':['ya'], 'ゆ':['yu'], 'よ':['yo'],
	'ら':['ra'], 'り':['ri'], 'る':['ru'], 'れ':['re'], 'ろ':['ro'],
	'わ':['wa'], 'を':['wo'], 'ん':['nn'],

	// 濁音
	'が':['ga'], 'ぎ':['gi'], 'ぐ':['gu'], 'げ':['ge'], 'ご':['go'],
	'ざ':['za'], 'じ':['ji','zi'], 'ず':['zu','du'], 'ぜ':['ze'], 'ぞ':['zo'],
	'だ':['da'], 'ぢ':['di','ji'], 'づ':['du','zu'], 'で':['de'], 'ど':['do'],
	'ば':['ba'], 'び':['bi'], 'ぶ':['bu'], 'べ':['be'], 'ぼ':['bo'],
	'ぱ':['pa'], 'ぴ':['pi'], 'ぷ':['pu'], 'ぺ':['pe'], 'ぽ':['po'],

	// 拗音
	'きゃ':['kya'], 'きゅ':['kyu'], 'きょ':['kyo'],
	'しゃ':['sya','sha'], 'しゅ':['syu','shu'], 'しょ':['syo','sho'], 'しぇ':['she'],
	'ちゃ':['tya','cha'], 'ちゅ':['tyu','chu'],	'ちぇ':['tye','che'], 'ちょ':['tyo','cho'],
	'にゃ':['nya'], 'にゅ':['nyu'], 'にょ':['nyo'],
	'ひゃ':['hya'], 'ひゅ':['hyu'], 'ひょ':['hyo'],
	'みゃ':['mya'], 'みゅ':['myu'], 'みょ':['myo'],
	'りゃ':['rya'], 'りゅ':['ryu'], 'りょ':['ryo'],
	'ぎゃ':['gya'], 'ぎゅ':['gyu'], 'ぎょ':['gyo'],
	'じゃ':['ja','jya','zya'], 'じゅ':['ju','jyu','zyu'], 'じょ':['jo','jyo','zyo'], 'じぇ':['je','jye','zye'],
	'ぢゃ':['dya'], 'ぢゅ':['dyu'], 'ぢょ':['dyo'],
	'でゃ':['dha'], 'でぃ':['dhi'], 'でゅ':['dhu'], 'でぇ':['dhe'],'でょ':['dho'],
	'びゃ':['bya'], 'びゅ':['byu'], 'びょ':['byo'],
	'ぴゃ':['pya'], 'ぴゅ':['pyu'], 'ぴょ':['pyo'],

	// 外来語・特殊音
	'ふぁ':['fa'], 'ふぃ':['fi'], 'ふぇ':['fe'], 'ふぉ':['fo'], 'ふゅ':['fyu'],
	'てぃ':['ti'], 'てゅ':['thu'], 'てぇ':['the'], 'でぃ':['di'], 'でゅ':['dyu'],
	'うぃ':['wi'], 'うぇ':['we'], 'うぉ':['wo'],
	'ヴァ':['va'], 'ヴィ':['vi'], 'ヴ':['vu'], 'ヴェ':['ve'], 'ヴォ':['vo'],
	'トゥ':['tu'], 'ドゥ':['du'],

	// 小文字（x/l 系）
	'ぁ':['xa','la'], 'ぃ':['xi','li'], 'ぅ':['xu','lu'], 'ぇ':['xe','le'], 'ぉ':['xo','lo'],
	'ゃ':['xya','lya'], 'ゅ':['xyu','lyu'], 'ょ':['xyo','lyo'],
	'っ':['xtu','ltu'], // 促音は次の子音を重ねて処理する

	// 記号
	'、':[','], '。':['.'], 'ー':['-'], '「':['['], '」':[']'], '！':['!'], '？':['?'], '・':['･'],
	'（':['（','('],'）':['）',')'],
	//数字
	'0':['0'], '1':['1'], '2':['2'], '3':['3'], '4':['4'],
	'5':['5'], '6':['6'], '7':['7'], '8':['8'], '9':['9'],

	// アルファベット対応
	'えす':['S','s'], 'ゆー':['U','u'], 'ぶい':['V','v']
};



// タイピングする文章のリスト
const sentences = [
	{
		jp: '自動車税は、\n車の所有者に毎年課される地方税で、排気量や用途によって金額が異なる。\n軽自動車は低額で、排気量の大きな車ほど高額に設定される。',
		kana: 'じどうしゃぜいは、くるまのしょゆうしゃにまいとしかされるちほうぜいで、はいきりょうやようとによってきんがくがことなる。けいじどうしゃはていがくで、はいきりょうのおおきなくるまほどこうがくにせっていされる。',
	},
	{
		jp: '自動車重量税は、\n車検時に支払う税金で、車両重量に応じて計算される。\n軽量で燃費の良い車は低額で、suvやワゴンなど重い車は高額になる。',
		kana: 'じどうしゃじゅうりょうぜいは、しゃけんじにしはらうぜいきんで、しゃりょうじゅうりょうにおうじてけいさんされる。けいりょうでねんぴのよいくるまはていがくで、えすゆーぶいやわごんなどおもいくるまはこうがくになる。',
	},
	{
		jp: '自賠責保険は、\n自動車事故で他人を死傷させた場合に最低限の補償を行う強制保険で、加入が法律で義務付けられる。\n未加入では車検を受けられない。',
		kana: 'じばいせきほけんは、じどうしゃじこでたにんをししょうさせたばあいにさいていげんのほしょうをおこなうきょうせいほけんで、かにゅうがほうりつでぎむづけられる。みかにゅうではしゃけんをうけられない。',
	},
	{
		jp: '車検は、\n道路運送車両法に基づく定期点検制度で、安全性や排ガス基準に適合しているかを確認する。\n通常2年ごとに受ける必要があり、整備不良車は通過できない。',
		kana: 'しゃけんは、どうろうんそうしゃりょうほうにもとづくていきてんけんせいどで、あんぜんせいやはいがすきじゅんにてきごうしているかをかくにんする。つうじょう2ねんごとにうけるひつようがあり、せいびふりょうしゃはつうかできない。',
	},
	{
		jp: '走行距離は、\nエンジンや足回りの使用状況を示す重要な指標である。\n過走行車は部品の摩耗が進み、査定額や中古市場での価値が低下するため、購入前に必ず確認する必要がある。',
		kana: 'そうこうきょりは、えんじんやあしまわりのしようじょうきょうをしめすじゅうようなしひょうである。かそうこうしゃはぶひんのまもうがすすみ、さていがくやちゅうこしじょうでのかちがていかするため、こうにゅうまえにかならずかくにんするひつようがある。',
	},
	{
		jp: '修復歴とは、\n事故などで車の骨格（フレーム）や重要部品が修理された履歴を指す。\n修復歴がある場合は、安全面の不安が残り、中古車査定で減額対象となる。',
		kana: 'しゅうふくれきとは、じこなどでくるまのこっかく（ふれーむ）やじゅうようぶひんがしゅうりされたりれきをさす。しゅうふくれきがあるばあいは、あんぜんめんのふあんがのこり、ちゅうこしゃさていでげんがくたいしょうとなる。',
	},
	{
		jp: '年式とは、\n車が初めて登録された年のことで、新しいほど中古車市場での価値は高くなる傾向にある。\n年式が古い車は価格が安いが、メンテナンス費用がかさむ可能性も考慮する必要がある。',
		kana: 'ねんしきとは、くるまがはじめてとうろくされたとしのことで、あたらしいほどちゅうこしゃしじょうでのかちはたかくなるけいこうにある。ねんしきがふるいくるまはかかくがやすいが、めんてなんすひようがかさむかのうせいもこうりょするひつようがある。',
	},
	{
		jp: 'ワンオーナー車とは、\n新車で購入されてから一度も所有者が変わっていない車のことである。\n整備履歴が明確で、大切に乗られてきた可能性が高いため、中古車市場で人気が高い。',
		kana: 'わんおーなーしゃとは、しんしゃでこうにゅうされてからいちどもしょうゆうしゃがかわっていないくるまのことである。せいびりれきがめいかくで、たいせつにのられてきたかのうせいがたかいため、ちゅうこしゃしじょうでにんきがたかい。',
	},
	{
		jp: '認定中古車とは、\n自動車ディーラーが厳しい基準で点検や整備を行い、保証を付けて販売する高品質な中古車のことだ。\n価格は高めだが、購入後の安心感が大きなメリットである。',
		kana: 'にんていちゅうこしゃとは、じどうしゃでぃーらーがきびしいきじゅんでてんけんやせいびをおこない、ほしょうをつけてはんばいするこうひんしつなちゅうこしゃのことだ。かかくはたかめだが、こうにゅうごのあんしんかんがおおきなめりっとである。',
	},
	{
		jp: '車両本体価格とは、\n税金や手数料を含まない、車そのものの値段のことである。\n実際に支払う総額は、これに諸費用が加わるため、必ず見積もりで総支払額を確認しよう。',
		kana: 'しゃりょうほんたいかかくとは、ぜいきんやてすうりょうをふくまない、くるまそのもののねだんのことである。じっさいにしはらうそうがくは、これにしょひようがくわわるため、かならずみつもりでそうしはらいがくをかくにんしよう。',
	},
	{
		jp: 'オプション装備は、\n中古車の査定額に大きく影響する要素の一つである。\n純正ナビやサンルーフ、先進安全装備などが付いていると、査定額がプラスになることが多い。',
		kana: 'おぷしょんそうびは、ちゅうこしゃのさていがくにおおきくえいきょうするようそのひとつである。じゅんせいなびやさんるーふ、せんしんあんぜんそうびなどがついていると、さていがくがぷらすになることがおおい。',
	},
	{
		jp: 'グレードとは、\n同じ車種の中での装備や性能の違いによるランク分けのことだ。\n上位グレードは快適装備やエンジン性能が優れているため、中古車市場でも高く評価される。',
		kana: 'ぐれーどとは、おなじしゃしゅのなかでのそうびやせいのうのちがいによるらんくわけのことだ。じょういぐれーどはかいてきそうびやえんじんせいのうがすぐれているため、ちゅうこしゃしじょうでもたかくひょうかされる。',
	},
	{
		jp: '整備記録簿とは、\n過去に行われた点検や整備の内容を記録した書類である。\nこれがある車は、メンテナンス履歴が明確で信頼性が高く、査定でも有利になる。',
		kana: 'せいびきろくぼとは、かこにおこなわれたてんけんやせいびのないようをきろくしたしょるいである。これがあるくるまは、めんてなんすりれきがめいかくでしんらいせいがたかく、さていでもゆうりになる。',
	},
	{
		jp: 'リサイクル料金は、\n車を将来廃車にする際のリサイクル費用を、所有者が前もって支払うものだ。\n中古車購入時にも、前の所有者が預けたリサイクル券の料金を支払う必要がある。',
		kana: 'りさいくるりょうきんは、くるまをしょうらいはいしゃにするさいのりさいくるひようを、しょゆうしゃがまえもってしはらうものだ。ちゅうこしゃこうにゅうじにも、まえのしょゆうしゃがあずけたりさいくるけんのりょうきんをしはらうひつようがある。',
	},
	{
		jp: '試乗は、\n中古車の状態を自分の五感で確かめるための重要なステップだ。\nエンジン音や乗り心地、操作性などをチェックし、納得した上で購入を決めよう。',
		kana: 'しじょうは、ちゅうこしゃのじょうたいをじぶんのごかんでたしかめるためのじゅうようなすてっぷだ。えんじんおんやのりごこち、そうさせいなどをちぇっくし、なっとくしたうえでこうにゅうをきめよう。',
	},
	{
		jp: '中古車の保証には、\nディーラーが提供する手厚い保証から、販売店独自の短期的な保証まで様々だ。\n保証の範囲や期間をよく確認することが、安心してカーライフを送るための鍵となる。',
		kana: 'ちゅうこしゃのほしょうには、でぃーらーがていきょうするてあついほしょうから、はんばいてんどくじのたんきてきなほしょうまでさまざまだ。ほしょうのはんいやきかんをよくかくにんすることが、あんしんしてかーらいふをおくるためのかぎとなる。',
	}
];


// ゲームの状態を管理する変数
let currentSentence;
let kanaUnits; // かなをタイピング単位に分解した配列
let unitIndex; // 現在のタイピング単位のインデックス
let romaBuffer; // 入力途中のローマ字
let totalRomaTypedLength; // タイプ済みのローマ字の総数
let score; //スコアの変数
let gameStarted;

// かな文字列をタイピング単位に分解する関数
function parseKana(kanaStr) {
	const units = [];
	let i = 0;
	while (i < kanaStr.length) {
		// 2文字で1単位の拗音などを先にチェック
		if (i + 1 < kanaStr.length && romaMap[kanaStr.substring(i, i + 2)]) {
			units.push(kanaStr.substring(i, i + 2));
			i += 2;
		} else { // 1文字で1単位
			units.push(kanaStr.substring(i, i + 1));
			i += 1;
		}
	}
	return units;
}

// 初期化関数
function initializeGame() {
	score = 0;
	updateScore();
	gameStarted = false;
	currentSentence = null;
	
	japaneseDisplay.innerText = '';
	kanaDisplay.innerText = '';
	startMessage.innerText = 'スペースキーを押して、スタート';
	startMessage.style.display = 'block';
}

// ゲーム開始処理
function startGame() {
	if (gameStarted) return;
	gameStarted = true;
	startMessage.style.display = 'none';
	nextSentence();
}

// 表示用のローマ字文字列を生成する関数
function generateDefaultRoma(units) {
	let result = '';
	for (let i = 0; i < units.length; i++) {
		const unit = units[i];
		if (unit === 'っ') {
			const nextUnit = units[i + 1];
			if (nextUnit && romaMap[nextUnit]) {
				result += romaMap[nextUnit][0][0]; // 次の単位の頭文字
			}
		} else if (romaMap[unit]) {
			result += romaMap[unit][0]; // 最初のパターンをデフォルトとして使用
		}
	}
	return result;
}


// 次の文章に進む関数
function nextSentence() {
	unitIndex = 0;
	romaBuffer = '';
	totalRomaTypedLength = 0;

	const randomIndex = Math.floor(Math.random() * sentences.length);
	currentSentence = sentences[randomIndex];
	
	// かなをタイピング単位に分解
	kanaUnits = parseKana(currentSentence.kana);
	// 表示用のローマ字を動的に生成
	currentSentence.roma = generateDefaultRoma(kanaUnits);
	
	japaneseDisplay.innerText = currentSentence.jp;
	updateKanaDisplay();
}

// ふりがな表示を更新する関数
function updateKanaDisplay() {
	if (!kanaUnits) return;
	const typedKana = kanaUnits.slice(0, unitIndex).join('');
	const untypedKana = kanaUnits.slice(unitIndex).join('');
	kanaDisplay.innerHTML = `<span class="typed">${typedKana}</span><span class="untyped">${untypedKana}</span>`;
}

// スコアを更新する関数
function updateScore() {
	// ① スコアの数値を更新（これは元のまま）
	scoreDisplay.innerText = score;

	// ② ゲージを更新
	// スコアの数だけ '■' を繰り返して表示する
	gaugeDisplay.innerText = '■'.repeat(score);

	// ★お好みで：スコアに応じてゲージの色を変えることもできます
	if (score >= 10) {
		gaugeDisplay.style.color = '#800080'; // 10以上は紫色
	} else if (score >= 5) {
		gaugeDisplay.style.color = '#ffa500'; // 5～9はオレンジ色
	} else {
		gaugeDisplay.style.color = '#ffddff'; // それ以外は緑色
	}
}



// かなに対応するローマ字パターンを取得する関数
function getRomaPatterns(kanaUnit, nextKanaUnit) {
	if (kanaUnit === 'っ') {
		if (!nextKanaUnit || !romaMap[nextKanaUnit]) return [];
		return romaMap[nextKanaUnit].map(roma => roma[0]); // 次の単位の頭文字
	}
	if (kanaUnit === 'ん') {
		const nextFirstChar = nextKanaUnit && romaMap[nextKanaUnit] ? romaMap[nextKanaUnit][0][0] : '';
		if (!['a', 'i', 'u', 'e', 'o', 'n', 'y'].includes(nextFirstChar)) {
			return ['nn'];
		}
		return ['nn'];
	}
	return romaMap[kanaUnit] || [];
}

// キーが押されたときの処理
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape') {
		initializeGame();
		return;
	}
	
	if (gameStarted && e.key === 'Tab') {
		e.preventDefault(); // ブラウザのデフォルトのTabキー操作を無効化
		nextSentence();     // 次の文章を読み込む関数を呼び出す
		return;             // スキップした後は、以降のキー判定は行わない
	}
	
	//スペースキーが押されたときだけゲーム開始する
	if (!gameStarted) {
		if (e.key === ' ' || e.key === '　') {
			startGame();
		}
		return; //ゲーム開始前は、タイピング処理に進まない
	}
	//括弧()も有効なキーとして判定する ★★★
	if (!currentSentence || e.key.length !== 1 || !/^[a-z0-9,.\-\[\]()]$/.test(e.key)) {
		return;
	}

	const newBuffer = romaBuffer + e.key;
	const targetUnit = kanaUnits[unitIndex];
	const nextUnit = kanaUnits[unitIndex + 1];
	
	const patterns = getRomaPatterns(targetUnit, nextUnit);
	let isMatch = false;
	let isComplete = false;

	for (const pattern of patterns) {
		if (pattern === newBuffer) {
			isComplete = true;
			break;
		}
		if (pattern.startsWith(newBuffer)) {
			isMatch = true;
		}
	}

	if (isComplete) {
		const defaultRoma = (targetUnit === 'っ')
			? (nextUnit && romaMap[nextUnit] ? romaMap[nextUnit][0][0] : '')
			: (romaMap[targetUnit] ? romaMap[targetUnit][0] : '');
		totalRomaTypedLength += defaultRoma.length;

		unitIndex++;
		romaBuffer = '';
		
		updateKanaDisplay();
	} else if (isMatch) {
		romaBuffer = newBuffer;
	} else {
		container.classList.add('mistype');
		setTimeout(() => {
			container.classList.remove('mistype');
		}, 200); // 0.2秒後に元に戻す
	}

	if (unitIndex === kanaUnits.length) {
		score++;
		updateScore();
		setTimeout(nextSentence, 300);
	}
});

// 最初にゲームを初期化
initializeGame();